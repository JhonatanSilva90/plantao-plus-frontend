import { Box, Card, CardContent, Divider, Typography } from "@mui/material";
import dayjs from "dayjs";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import type { Shift } from "../../../types/shift";
import type { Hospital } from "../../../types/hospital";

import styles from "./FinanceShiftList.module.scss";

interface FinanceShiftListProps {
  completed: Shift[];
  scheduled: Shift[];
  hospitals: Hospital[];
}

export function FinanceShiftList({
  completed,
  scheduled,
  hospitals,
}: FinanceShiftListProps) {
  const formatCurrency = (value: number) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const formatDate = (date: string) => dayjs(date).format("DD/MM/YYYY");

  const renderShiftsByDate = (shifts: Shift[]) => {
    const groupedByDate = shifts.reduce<Record<string, Shift[]>>(
      (groups, shift) => {
        const date = dayjs(shift.startAt).format("YYYY-MM-DD");

        if (!groups[date]) {
          groups[date] = [];
        }

        groups[date].push(shift);

        return groups;
      },
      {},
    );

    return Object.keys(groupedByDate)
      .sort()
      .map((date) => (
        <Box key={date} className={styles.shiftList}>
          {groupedByDate[date].map((shift) => (
            <Card key={shift.id} className={styles.shiftCard}>
              <CardContent className={styles.shiftCardContent}>
                <Box className={styles.shiftInfo}>
                  <Box className={styles.infoRow}>
                    <Typography className={styles.infoLabel}>
                      Data do plantão
                    </Typography>

                    <Box className={styles.dateValue}>
                      <Typography className={styles.infoValue}>
                        {formatDate(shift.startAt)}
                      </Typography>

                      <CalendarMonthOutlinedIcon
                        className={styles.calendarIcon}
                      />
                    </Box>
                  </Box>
                </Box>

                <Divider />

                <Box className={styles.amountRow}>
                  <Typography variant="body2">Valor do plantão</Typography>

                  <Typography variant="h6" className={styles.amount}>
                    {formatCurrency(shift.amount)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      ));
  };

  const renderHospitalGroups = (shifts: Shift[]) => {
    const hospitalGroups = new Map<string, Shift[]>();

    shifts.forEach((shift) => {
      if (!hospitalGroups.has(shift.hospitalId)) {
        hospitalGroups.set(shift.hospitalId, []);
      }

      hospitalGroups.get(shift.hospitalId)?.push(shift);
    });

    return [...hospitalGroups.entries()].map(([hospitalId, hospitalShifts]) => {
      const hospital = hospitals.find((item) => item.id === hospitalId);

      if (!hospital) return null;

      const hospitalTotal = hospitalShifts.reduce(
        (total, shift) => total + shift.amount,
        0,
      );

      return (
        <Box key={hospitalId} className={styles.hospitalGroup}>
          <Box
            className={styles.groupHeader}
            style={{
              backgroundColor: `color-mix(in srgb, ${hospital.color} 12%, white)`,
            }}
          >
            <Box className={styles.hospitalHeader}>
              <LocalHospitalOutlinedIcon className={styles.hospitalIcon} />

              <Box className={styles.hospitalInfo}>
                <Typography className={styles.hospitalName}>
                  {hospital.name}
                </Typography>
              </Box>
            </Box>

            <Box className={styles.hospitalSubtotal}>
              <Typography variant="caption">
                {hospitalShifts.length}{" "}
                {hospitalShifts.length === 1 ? "plantão" : "plantões"}
              </Typography>

              <Typography variant="subtitle1">
                {formatCurrency(hospitalTotal)}
              </Typography>
            </Box>
          </Box>

          {renderShiftsByDate(hospitalShifts)}
        </Box>
      );
    });
  };

  return (
    <Box className={styles.listContainer}>
      <Box className={styles.hospitalGroups}>
        <Box>
          <Typography variant="h6" className={styles.listTitle}>
            Plantões realizados
          </Typography>

          {completed.length > 0 ? (
            renderHospitalGroups(completed)
          ) : (
            <Typography className={styles.emptyMessage}>
              Nenhum plantão realizado neste mês.
            </Typography>
          )}
        </Box>

        <Box>
          <Typography variant="h6" className={styles.listTitle}>
            Plantões previstos
          </Typography>

          {scheduled.length > 0 ? (
            renderHospitalGroups(scheduled)
          ) : (
            <Typography className={styles.emptyMessage}>
              Nenhum plantão previsto para este mês.
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}
