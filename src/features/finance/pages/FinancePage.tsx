import { useEffect, useMemo, useState } from "react";
import { Box, Card, CardContent, Typography, IconButton } from "@mui/material";
import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

import { getShifts } from "../../../services/shiftService";
import { getHospitals } from "../../../services/hospitalService";
import { getFinanceShifts } from "../services/financeService";
import { FinanceShiftList } from "../components/FinanceShiftList";

import type { Shift } from "../../../types/shift";
import type { Hospital } from "../../../types/hospital";

import styles from "./FinancePage.module.scss";

dayjs.locale("pt-br");

export function FinancePage() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(dayjs());

  useEffect(() => {
    getShifts().then(setShifts);
    getHospitals().then(setHospitals);
  }, []);

  const selectedMonthValue = selectedMonth.format("YYYY-MM");

  const financeShifts = useMemo(
    () => getFinanceShifts(shifts, selectedMonthValue),
    [shifts, selectedMonthValue],
  );

  const monthLabel = selectedMonth.format("MMMM [de] YYYY");
  const formattedMonthLabel =
    monthLabel.charAt(0).toLocaleUpperCase("pt-BR") + monthLabel.slice(1);

  const formatCurrency = (value: number) =>
    value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  const completedTotal = financeShifts.completed.reduce(
    (total, shift) => total + shift.amount,
    0,
  );

  const scheduledTotal = financeShifts.scheduled.reduce(
    (total, shift) => total + shift.amount,
    0,
  );

  return (
    <Box className={styles.financeContainer}>
      <Box className={styles.header}>
        <Typography variant="h5" component="h1">
          Financeiro
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Acompanhe os valores dos seus plantões realizados e agendados.
        </Typography>
      </Box>

      <Box className={styles.monthSelector}>
        <IconButton
          aria-label="Mês anterior"
          onClick={() =>
            setSelectedMonth((month) => month.subtract(1, "month"))
          }
        >
          <ChevronLeftOutlinedIcon />
        </IconButton>

        <Typography variant="subtitle1" className={styles.monthLabel}>
          {formattedMonthLabel}
        </Typography>

        <IconButton
          aria-label="Próximo mês"
          onClick={() => setSelectedMonth((month) => month.add(1, "month"))}
        >
          <ChevronRightOutlinedIcon />
        </IconButton>
      </Box>

      <Box className={styles.summary}>
        <Card className={styles.summaryCard}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Plantões realizados
            </Typography>
            <Typography variant="h5">
              {formatCurrency(completedTotal)}
            </Typography>
          </CardContent>
        </Card>

        <Card className={styles.summaryCard}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Plantões previstos
            </Typography>
            <Typography variant="h5">
              {formatCurrency(scheduledTotal)}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <FinanceShiftList
        completed={financeShifts.completed}
        scheduled={financeShifts.scheduled}
        hospitals={hospitals}
      />
    </Box>
  );
}
