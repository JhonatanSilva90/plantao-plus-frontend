import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";

import {
  Add,
  Close,
  EditOutlined,
  InfoOutlined,
  LocationOnOutlined,
} from "@mui/icons-material";

import {
  createHospital,
  getHospitals,
  updateHospital,
} from "../../../services/hospitalService";

import type { Hospital } from "../../../types/hospital";

import { type HospitalFormData } from "../schemas/hospitalSchema";

import { HospitalForm } from "../components/HospitalForm";

import styles from "./HospitalsPage.module.scss";

const paymentFrequencyLabels = {
  MONTHLY: "Mensal",
  BIMONTHLY: "Bimestral",
  QUARTERLY: "Trimestral",
};

export function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(
    null,
  );

  const initialValues = useMemo(() => {
    if (!selectedHospital) return undefined;

    return {
      name: selectedHospital.name,
      address: selectedHospital.address ?? "",
      color: selectedHospital.color,
      frequency: selectedHospital.paymentConfig.frequency,
      firstPaymentMonth: selectedHospital.paymentConfig.firstPaymentMonth,
      expectedPaymentDay: selectedHospital.paymentConfig.expectedPaymentDay,
    };
  }, [selectedHospital]);

  useEffect(() => {
    async function loadHospitals() {
      try {
        const data = await getHospitals();
        setHospitals(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadHospitals();
  }, []);

  async function handleSaveHospital(data: HospitalFormData) {
    try {
      setSaving(true);
      setSaveError(false);

      const hospitalData: Hospital = {
        id: selectedHospital?.id ?? crypto.randomUUID(),
        name: data.name.trim(),
        address: data.address?.trim() || undefined,
        color: data.color,
        paymentConfig: {
          frequency: data.frequency,
          firstPaymentMonth: data.firstPaymentMonth,
          expectedPaymentDay: data.expectedPaymentDay,
        },
      };

      if (selectedHospital) {
        await updateHospital(hospitalData);

        setHospitals((currentHospitals) =>
          currentHospitals.map((hospital) =>
            hospital.id === hospitalData.id ? hospitalData : hospital,
          ),
        );
      } else {
        await createHospital(hospitalData);

        setHospitals((currentHospitals) => [...currentHospitals, hospitalData]);
      }

      setOpenDialog(false);
      setSelectedHospital(null);
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }

  function handleOpenCreateDialog() {
    setSelectedHospital(null);
    setSaveError(false);
    setOpenDialog(true);
  }

  function handleEditHospital(hospital: Hospital) {
    setSelectedHospital(hospital);
    setSaveError(false);
    setOpenDialog(true);
  }

  function handleCloseDialog() {
    if (saving) return;

    setOpenDialog(false);
    setSaveError(false);
    setSelectedHospital(null);
  }

  if (loading) {
    return (
      <Box className={styles.loading}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error">Não foi possível carregar os hospitais.</Alert>
    );
  }

  return (
    <Box className={styles.page}>
      <Box className={styles.header}>
        <Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
            Hospitais
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Gerencie seus hospitais e configurações de pagamento.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenCreateDialog}
        >
          Adicionar hospital
        </Button>
      </Box>

      {hospitals.length > 0 ? (
        <Box className={styles.hospitalList}>
          {hospitals.map((hospital) => (
            <Card key={hospital.id} className={styles.hospitalCard}>
              <CardContent className={styles.cardContent}>
                <Box
                  className={styles.colorIndicator}
                  sx={{ backgroundColor: hospital.color }}
                />

                <Box className={styles.hospitalInfo}>
                  <Box className={styles.cardHeader}>
                    <Typography
                      variant="subtitle1"
                      component="h2"
                      className={styles.hospitalName}
                      sx={{ fontWeight: 700 }}
                    >
                      {hospital.name}
                    </Typography>

                    <Box className={styles.cardActions}>
                      <Chip
                        label={
                          paymentFrequencyLabels[
                            hospital.paymentConfig.frequency
                          ]
                        }
                        size="small"
                        color="success"
                        className={styles.frequencyChip}
                      />

                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEditHospital(hospital)}
                        aria-label={`Editar ${hospital.name}`}
                      >
                        <EditOutlined fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box className={styles.address}>
                    <LocationOnOutlined fontSize="small" />

                    <Typography variant="body2" color="text.secondary">
                      {hospital.address || "Endereço não informado"}
                    </Typography>
                  </Box>

                  <Divider className={styles.divider} />

                  <Box className={styles.paymentInfo}>
                    <Typography variant="body2" color="text.secondary">
                      Pagamento previsto
                    </Typography>

                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {hospital.paymentConfig.expectedPaymentDay
                        ? `Dia ${hospital.paymentConfig.expectedPaymentDay}`
                        : "Dia não definido"}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary">
          Nenhum hospital cadastrado.
        </Typography>
      )}

      <Box className={styles.infoBanner}>
        <InfoOutlined />

        <Typography variant="body2">
          Cadastre seus hospitais para organizar seus plantões e acompanhar os
          pagamentos.
        </Typography>
      </Box>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
              {selectedHospital ? "Editar hospital" : "Adicionar hospital"}
            </Typography>

            <IconButton
              onClick={handleCloseDialog}
              disabled={saving}
              aria-label="Fechar"
            >
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          {saveError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              Não foi possível salvar o hospital. Tente novamente.
            </Alert>
          )}

          <HospitalForm
            onSubmit={handleSaveHospital}
            onCancel={handleCloseDialog}
            isSubmitting={saving}
            initialValues={initialValues}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
