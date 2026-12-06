import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Stack,
  Typography,
  TextField,
  MenuItem,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
} from "@mui/material";

import {
  AccessTime,
  CalendarToday,
  History,
  LocalHospital,
  CheckCircleOutlined,
  Repeat,
  Search,
  FilterList,
} from "@mui/icons-material";

import dayjs from "dayjs";
import "dayjs/locale/pt-br";

import type { Shift } from "../../../types/shift";
import type { Hospital } from "../../../types/hospital";

import { getShifts } from "../../../services/shiftService";
import { getHospitals } from "../../../services/hospitalService";

import styles from "./HistoryPage.module.scss";

dayjs.locale("pt-br");

interface HistoryItem extends Shift {
  hospital?: Hospital;
}

export function HistoryPage() {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [periodFilter, setPeriodFilter] = useState("ALL");

  const [selectedShift, setSelectedShift] = useState<HistoryItem | null>(null);

  useEffect(() => {
    async function loadHistory() {
      try {
        const [allShifts, allHospitals] = await Promise.all([
          getShifts(),
          getHospitals(),
        ]);

        const historicalShifts = allShifts
          .filter(
            (shift) =>
              shift.status === "COMPLETED" || shift.status === "TRANSFERRED",
          )
          .sort(
            (a, b) =>
              new Date(b.startAt).getTime() - new Date(a.startAt).getTime(),
          );

        setShifts(historicalShifts);
        setHospitals(allHospitals);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    }

    loadHistory();
  }, []);

  const historyItems: HistoryItem[] = useMemo(
    () =>
      shifts.map((shift) => ({
        ...shift,
        hospital: hospitals.find(
          (hospital) => hospital.id === shift.hospitalId,
        ),
      })),
    [shifts, hospitals],
  );

  const filteredHistoryItems = useMemo(() => {
    return historyItems.filter((shift) => {
      const hospitalName = shift.hospital?.name.toLowerCase() ?? "";
      const search = searchTerm.toLowerCase();

      const matchesSearch = hospitalName.includes(search);

      const matchesStatus =
        statusFilter === "ALL" || shift.status === statusFilter;

      const shiftDate = dayjs(shift.startAt);
      const today = dayjs();

      let matchesPeriod = true;

      if (periodFilter === "CURRENT_MONTH") {
        matchesPeriod = shiftDate.isSame(today, "month");
      }

      if (periodFilter === "LAST_3_MONTHS") {
        matchesPeriod = !shiftDate.isBefore(today.subtract(3, "month"));
      }

      if (periodFilter === "CURRENT_YEAR") {
        matchesPeriod = shiftDate.isSame(today, "year");
      }

      return matchesSearch && matchesStatus && matchesPeriod;
    });
  }, [historyItems, searchTerm, statusFilter, periodFilter]);

  const completedCount = shifts.filter(
    (shift) => shift.status === "COMPLETED",
  ).length;

  const transferredCount = shifts.filter(
    (shift) => shift.status === "TRANSFERRED",
  ).length;

  const groupedHistory = useMemo(() => {
    return filteredHistoryItems.reduce<Record<string, HistoryItem[]>>(
      (groups, shift) => {
        const month = dayjs(shift.startAt)
          .locale("pt-br")
          .format("MMMM [de] YYYY");

        const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1);

        if (!groups[formattedMonth]) {
          groups[formattedMonth] = [];
        }

        groups[formattedMonth].push(shift);

        return groups;
      },
      {},
    );
  }, [filteredHistoryItems]);

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  }

  function formatDate(date: string) {
    return dayjs(date).format("DD/MM/YYYY");
  }

  function formatTime(date: string) {
    return dayjs(date).format("HH:mm");
  }

  function handleOpenDetails(shift: HistoryItem) {
    setSelectedShift(shift);
  }

  function handleCloseDetails() {
    setSelectedShift(null);
  }

  if (isLoading) {
    return (
      <Box className={styles.loading}>
        <CircularProgress />
        <Typography>Carregando histórico...</Typography>
      </Box>
    );
  }

  if (hasError) {
    return (
      <Alert severity="error">
        Não foi possível carregar o histórico. Tente novamente.
      </Alert>
    );
  }

  return (
    <Box className={styles.page}>
      <Box className={styles.header}>
        <Box className={styles.headerIcon}>
          <History />
        </Box>

        <Box>
          <Typography variant="h5" className={styles.title}>
            Histórico
          </Typography>

          <Typography className={styles.subtitle}>
            Seus plantões anteriores
          </Typography>
        </Box>
      </Box>

      <Box className={styles.summary}>
        <Card className={styles.summaryCard}>
          <CardContent className={styles.summaryContent}>
            <Box className={styles.summaryHeader}>
              <CheckCircleOutlined className={styles.summaryIconSuccess} />

              <Typography className={styles.summaryLabel}>
                Realizados
              </Typography>
            </Box>

            <Typography className={styles.summaryValue}>
              {completedCount}
            </Typography>
          </CardContent>
        </Card>

        <Card className={styles.summaryCard}>
          <CardContent className={styles.summaryContent}>
            <Box className={styles.summaryHeader}>
              <Repeat className={styles.summaryIconInfo} />

              <Typography className={styles.summaryLabel}>
                Transferidos
              </Typography>
            </Box>

            <Typography className={styles.summaryValue}>
              {transferredCount}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box className={styles.filters}>
        <Box className={styles.filtersTitle}>
          <FilterList />

          <Typography>Pesquisar e filtrar</Typography>
        </Box>

        <TextField
          fullWidth
          size="small"
          placeholder="Buscar por hospital..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className={styles.searchField}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            },
          }}
        />

        <Box className={styles.filterFields}>
          <TextField
            select
            fullWidth
            size="small"
            label="Situação"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <MenuItem value="ALL">Todos</MenuItem>
            <MenuItem value="COMPLETED">Realizados</MenuItem>
            <MenuItem value="TRANSFERRED">Transferidos</MenuItem>
          </TextField>

          <TextField
            select
            fullWidth
            size="small"
            label="Período"
            value={periodFilter}
            onChange={(event) => setPeriodFilter(event.target.value)}
          >
            <MenuItem value="ALL">Todo o período</MenuItem>
            <MenuItem value="CURRENT_MONTH">Mês atual</MenuItem>
            <MenuItem value="LAST_3_MONTHS">Últimos 3 meses</MenuItem>
            <MenuItem value="CURRENT_YEAR">Ano atual</MenuItem>
          </TextField>
        </Box>
      </Box>

      <Box className={styles.historySection}>
        <Typography variant="h6" className={styles.sectionTitle}>
          Plantões anteriores
        </Typography>

        {filteredHistoryItems.length === 0 ? (
          <Box className={styles.emptyState}>
            <History className={styles.emptyIcon} />

            <Typography className={styles.emptyTitle}>
              Nenhum plantão encontrado
            </Typography>

            <Typography className={styles.emptyDescription}>
              Não encontramos plantões com os filtros selecionados.
            </Typography>
          </Box>
        ) : (
          Object.entries(groupedHistory).map(([month, items]) => (
            <Box key={month} className={styles.monthGroup}>
              <Typography className={styles.monthTitle}>{month}</Typography>

              <Stack spacing={1.5}>
                {items.map((shift) => {
                  const isCompleted = shift.status === "COMPLETED";
                  const hospitalColor = shift.hospital?.color ?? "#78847D";

                  return (
                    <Card key={shift.id} className={styles.shiftCard}>
                      <Box
                        className={styles.shiftAction}
                        onClick={() => handleOpenDetails(shift)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleOpenDetails(shift);
                          }
                        }}
                      >
                        <CardContent className={styles.shiftContent}>
                          <Box className={styles.shiftHeader}>
                            <Box className={styles.hospitalInfo}>
                              <Box
                                className={styles.hospitalIcon}
                                sx={{
                                  color: hospitalColor,
                                  backgroundColor: `${hospitalColor}18`,
                                }}
                              >
                                <LocalHospital />
                              </Box>

                              <Box className={styles.hospitalText}>
                                <Typography className={styles.hospitalName}>
                                  {shift.hospital?.name ??
                                    "Hospital não encontrado"}
                                </Typography>

                                <Typography className={styles.shiftDate}>
                                  <CalendarToday />
                                  {formatDate(shift.startAt)}
                                </Typography>
                              </Box>
                            </Box>

                            <Chip
                              label={isCompleted ? "Realizado" : "Transferido"}
                              color={isCompleted ? "success" : "info"}
                              size="small"
                              className={styles.statusChip}
                            />
                          </Box>

                          <Box className={styles.shiftFooter}>
                            <Box className={styles.shiftTime}>
                              <AccessTime />

                              <Typography>
                                {formatTime(shift.startAt)} às{" "}
                                {formatTime(shift.endAt)}
                              </Typography>
                            </Box>

                            <Typography className={styles.shiftAmount}>
                              {formatCurrency(shift.amount)}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Box>
                    </Card>
                  );
                })}
              </Stack>
            </Box>
          ))
        )}
      </Box>

      <Dialog
        open={selectedShift !== null}
        onClose={handleCloseDetails}
        fullWidth
        maxWidth="sm"
      >
        {selectedShift && (
          <>
            <DialogTitle>Detalhes do plantão</DialogTitle>

            <DialogContent dividers>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {selectedShift.hospital?.name ?? "Hospital não encontrado"}
                  </Typography>

                  <Chip
                    label={
                      selectedShift.status === "COMPLETED"
                        ? "Realizado"
                        : "Transferido"
                    }
                    color={
                      selectedShift.status === "COMPLETED" ? "success" : "info"
                    }
                    size="small"
                  />
                </Box>

                <Divider />

                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Data e horário de término
                  </Typography>

                  <Typography sx={{ fontWeight: 600 }}>
                    {formatDate(selectedShift.startAt)} às{" "}
                    {formatTime(selectedShift.startAt)}
                  </Typography>
                </Box>

                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Data e horário de término
                  </Typography>

                  <Typography sx={{ fontWeight: 600 }}>
                    {formatDate(selectedShift.endAt)} às{" "}
                    {formatTime(selectedShift.endAt)}
                  </Typography>
                </Box>

                <Box>
                  <Typography color="text.secondary" variant="body2">
                    Valor do plantão
                  </Typography>

                  <Typography sx={{ fontWeight: 700, color: "success.main" }}>
                    {formatCurrency(selectedShift.amount)}
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700 }}
                    gutterBottom
                  >
                    Observações
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {selectedShift.notes?.trim() ||
                      "Nenhuma observação registrada."}
                  </Typography>
                </Box>
              </Stack>
            </DialogContent>

            <DialogActions>
              <Button onClick={handleCloseDetails} color="primary">
                Fechar
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
