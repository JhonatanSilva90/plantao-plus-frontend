import {
  Button,
  Card,
  CardActionArea,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Typography,
  TextField,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import dayjs from "dayjs";
import { useState } from "react";
import type { Dayjs } from "dayjs";
import type { Shift, PaymentRecipient } from "../../../types/shift";
import type { Hospital } from "../../../types/hospital";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import DomainAddIcon from "@mui/icons-material/DomainAdd";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import styles from "./ShiftList.module.scss";

interface ShiftListProps {
  shifts: Shift[];
  hospitals: Hospital[];
  displayedMonth: Dayjs | null;
  onEdit: (shift: Shift) => void;
  onDelete: (shiftId: string) => Promise<void> | void;
  onTransfer: (
    shift: Shift,
    observation: string,
    paymentRecipient: PaymentRecipient,
  ) => Promise<void> | void;
}

const statusLabels: Record<Shift["status"], string> = {
  SCHEDULED: "Agendado",
  COMPLETED: "Realizado",
  TRANSFERRED: "Transferido",
};

const statusStyles = {
  SCHEDULED: {
    color: "#087A50",
    background: "#E5F3EC",
    icon: <EventAvailableOutlinedIcon />,
  },
  COMPLETED: {
    color: "#3978C5",
    background: "#EAF1FA",
    icon: <CheckCircleIcon />,
  },
  TRANSFERRED: {
    color: "#B7791F",
    background: "#FFF4DC",
    icon: <SwapHorizOutlinedIcon />,
  },
  CANCELLED: {
    color: "#DC5555",
    background: "#FCEAEA",
    icon: <DeleteOutlineOutlinedIcon />,
  },
};

export function ShiftList({
  shifts,
  hospitals,
  displayedMonth,
  onDelete,
  onEdit,
  onTransfer,
}: ShiftListProps) {
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
  const [shiftToDelete, setShiftToDelete] = useState<Shift | null>(null);
  const [transferShift, setTransferShift] = useState<Shift | null>(null);
  const [transferObservation, setTransferObservation] = useState("");
  const [paymentRecipient, setPaymentRecipient] = useState<
    PaymentRecipient | ""
  >("");

  if (!displayedMonth) {
    return (
      <Typography>Selecione um mês para visualizar os plantões.</Typography>
    );
  }

  return (
    <div className={styles.container}>
      <Typography variant="h6" className={styles.title}>
        Próximos plantões
      </Typography>

      {shifts.length === 0 ? (
        <Typography className={styles.emptyMessage}>
          Nenhum plantão encontrado para este mês.
        </Typography>
      ) : (
        <div className={styles.shiftList}>
          {shifts.map((shift) => {
            const hospital = hospitals.find(
              (item) => item.id === shift.hospitalId,
            );

            const hospitalColor = hospital?.color ?? "#78847D";

            return (
              <Card key={shift.id} className={styles.shiftCard}>
                <CardActionArea
                  className={styles.cardAction}
                  onClick={() => setSelectedShift(shift)}
                >
                  <div
                    className={styles.hospitalStripe}
                    style={{ backgroundColor: hospitalColor }}
                  />

                  <CardContent className={styles.cardContent}>
                    <div className={styles.shiftInfo}>
                      <Typography className={styles.hospitalName}>
                        {hospital?.name ?? "Hospital não encontrado"}
                      </Typography>

                      <div className={styles.shiftDate}>
                        <CalendarTodayOutlinedIcon />
                        <Typography>
                          {dayjs(shift.startAt).format("DD/MM")} -{" "}
                          {dayjs(shift.startAt).format("HH[h]")} às{" "}
                          {dayjs(shift.endAt).format("HH[h]")}
                        </Typography>
                      </div>
                    </div>

                    <div
                      className={styles.amount}
                      style={{ backgroundColor: hospitalColor }}
                    >
                      <Typography>
                        {shift.amount.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                      </Typography>
                    </div>
                  </CardContent>
                </CardActionArea>
              </Card>
            );
          })}
        </div>
      )}
      <Dialog
        open={selectedShift !== null}
        onClose={() => setSelectedShift(null)}
        fullWidth
        maxWidth="sm"
        className={styles.shiftDialog}
      >
        {selectedShift && (
          <>
            <DialogContent className={styles.dialogContent}>
              {/* Data do plantão */}
              <div className={styles.dialogDate}>
                <CalendarMonthOutlinedIcon />
                <Typography>
                  {dayjs(selectedShift.startAt).format("ddd, DD [de] MMMM")}
                </Typography>
              </div>

              <div className={styles.hospitalInfo}>
                <div className={styles.hospitalDetails}>
                  <div className={styles.hospitalIcon}>
                    <DomainAddIcon />
                  </div>

                  <div className={styles.hospitalText}>
                    <Typography className={styles.hospitalName}>
                      {hospitals.find(
                        (hospital) => hospital.id === selectedShift.hospitalId,
                      )?.name ?? "Hospital não encontrado"}
                    </Typography>

                    <div className={styles.shiftTime}>
                      <AccessTimeOutlinedIcon />
                      <Typography>
                        {dayjs(selectedShift.startAt).format("HH[h]")} às{" "}
                        {dayjs(selectedShift.endAt).format("HH[h]")}
                      </Typography>
                    </div>
                  </div>
                </div>

                <Divider />

                <div className={styles.shiftSummary}>
                  <div className={styles.shiftValue}>
                    <Typography>Valor do plantão</Typography>
                    <Typography>
                      {selectedShift.amount.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </Typography>
                  </div>

                  <div
                    className={styles.statusPill}
                    style={{
                      color: statusStyles[selectedShift.status].color,
                      backgroundColor:
                        statusStyles[selectedShift.status].background,
                    }}
                  >
                    {statusStyles[selectedShift.status].icon}
                    <Typography>
                      {statusLabels[selectedShift.status]}
                    </Typography>
                  </div>
                </div>
              </div>

              {/* Ações */}
              <div className={styles.actions}>
                <Typography className={styles.sectionTitle}>Ações</Typography>

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<EditOutlinedIcon />}
                  className={styles.actionButton}
                  onClick={() => {
                    onEdit(selectedShift!);
                    setSelectedShift(null);
                  }}
                >
                  Editar
                </Button>

                {selectedShift.status === "SCHEDULED" && (
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<SwapHorizOutlinedIcon />}
                    className={styles.actionButton}
                    onClick={() => {
                      setTransferShift(selectedShift);
                      setTransferObservation("");
                      setSelectedShift(null);
                      setPaymentRecipient("");
                    }}
                  >
                    Transferir plantão
                  </Button>
                )}

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<DeleteOutlineOutlinedIcon />}
                  className={`${styles.actionButton} ${styles.cancelButton}`}
                  onClick={() => {
                    setShiftToDelete(selectedShift);
                    setSelectedShift(null);
                  }}
                >
                  Excluir plantão
                </Button>
              </div>
            </DialogContent>

            {/* Rodapé */}
            <DialogActions className={styles.dialogActions}>
              <Button
                variant="contained"
                fullWidth
                onClick={() => setSelectedShift(null)}
              >
                Fechar
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
      <Dialog
        open={shiftToDelete !== null}
        onClose={() => setShiftToDelete(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            Excluir plantão?
          </Typography>

          <Typography>
            Tem certeza de que deseja excluir este plantão? Essa ação não poderá
            ser desfeita.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setShiftToDelete(null)}>Voltar</Button>

          <Button
            color="error"
            variant="contained"
            onClick={async () => {
              if (!shiftToDelete) return;

              await onDelete(shiftToDelete.id);
              setShiftToDelete(null);
            }}
          >
            Confirmar exclusão
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={transferShift !== null}
        onClose={() => {
          setTransferShift(null);
          setTransferObservation("");
          setPaymentRecipient("");
        }}
        fullWidth
        maxWidth="xs"
        className={styles.transferDialog}
      >
        {transferShift && (
          <>
            <DialogTitle className={styles.transferTitle}>
              Transferir plantão
            </DialogTitle>

            <DialogContent className={styles.transferContent}>
              {/* Resumo do plantão */}
              <div className={styles.transferSummary}>
                <div className={styles.transferHospital}>
                  <div className={styles.hospitalIcon}>
                    <DomainAddIcon />
                  </div>

                  <div>
                    <Typography className={styles.transferHospitalName}>
                      {hospitals.find(
                        (hospital) => hospital.id === transferShift.hospitalId,
                      )?.name ?? "Hospital não encontrado"}
                    </Typography>

                    <Typography className={styles.transferDate}>
                      {dayjs(transferShift.startAt).format("DD/MM")} ·{" "}
                      {dayjs(transferShift.startAt).format("HH[h]")} às{" "}
                      {dayjs(transferShift.endAt).format("HH[h]")}
                    </Typography>
                  </div>
                </div>

                <Typography className={styles.transferAmount}>
                  {transferShift.amount.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </Typography>
              </div>

              <Divider />
              {/* Direito ao recebimento */}
              <div className={styles.transferObservation}>
                <Typography className={styles.transferSectionTitle}>
                  Quem terá direito ao recebimento?
                </Typography>

                <RadioGroup
                  value={paymentRecipient}
                  onChange={(event) =>
                    setPaymentRecipient(event.target.value as PaymentRecipient)
                  }
                >
                  <FormControlLabel
                    value="SELF"
                    control={<Radio />}
                    label="Eu continuo com o direito ao recebimento"
                  />

                  <FormControlLabel
                    value="OTHER"
                    control={<Radio />}
                    label="Outro médico terá direito ao recebimento"
                  />
                </RadioGroup>
              </div>

              {/* Observação */}
              <div className={styles.transferObservation}>
                <Typography className={styles.transferSectionTitle}>
                  Observação
                </Typography>

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Adicione uma observação sobre a transferência..."
                  value={transferObservation}
                  onChange={(event) =>
                    setTransferObservation(event.target.value)
                  }
                  required
                />

                <Typography className={styles.transferHelper}>
                  Opcional: informe o nome do médico para quem passou o plantão
                  ou outras informações relevantes.
                </Typography>
              </div>
            </DialogContent>

            <DialogActions className={styles.transferActions}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => {
                  setTransferShift(null);
                  setTransferObservation("");
                  setPaymentRecipient("");
                }}
              >
                Cancelar
              </Button>

              <Button
                fullWidth
                variant="contained"
                onClick={async () => {
                  await onTransfer(
                    transferShift,
                    transferObservation.trim(),
                    paymentRecipient as PaymentRecipient,
                  );

                  setTransferShift(null);
                  setTransferObservation("");
                  setPaymentRecipient("");
                }}
                disabled={!paymentRecipient}
              >
                Transferir
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </div>
  );
}
