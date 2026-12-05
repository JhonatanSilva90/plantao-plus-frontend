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
} from "@mui/material";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import dayjs from "dayjs";
import { useState } from "react";
import type { Dayjs } from "dayjs";
import type { Shift } from "../../../types/shift";
import type { Hospital } from "../../../types/hospital";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import SwapHorizOutlinedIcon from "@mui/icons-material/SwapHorizOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import styles from "./ShiftList.module.scss";

interface ShiftListProps {
  shifts: Shift[];
  hospitals: Hospital[];
  displayedMonth: Dayjs | null;
}

const statusLabels: Record<Shift["status"], string> = {
  SCHEDULED: "Agendado",
  COMPLETED: "Realizado",
  TRANSFERRED: "Transferido",
  CANCELLED: "Cancelado",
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
    icon: <CancelOutlinedIcon />,
  },
};

export function ShiftList({
  shifts,
  hospitals,
  displayedMonth,
}: ShiftListProps) {
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);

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
                    <LocalHospitalOutlinedIcon />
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
                    // Implementaremos a edição posteriormente.
                  }}
                >
                  Editar
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<SwapHorizOutlinedIcon />}
                  className={styles.actionButton}
                  onClick={() => {
                    // Implementaremos a transferência posteriormente.
                  }}
                >
                  Passar plantão
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<DeleteOutlineOutlinedIcon />}
                  className={`${styles.actionButton} ${styles.cancelButton}`}
                  onClick={() => {
                    // Implementaremos o cancelamento posteriormente.
                  }}
                >
                  Cancelar plantão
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
    </div>
  );
}
