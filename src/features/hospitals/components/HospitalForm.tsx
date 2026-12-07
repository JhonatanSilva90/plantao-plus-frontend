import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  hospitalSchema,
  type HospitalFormData,
} from "../schemas/hospitalSchema";

interface HospitalFormProps {
  onSubmit: (data: HospitalFormData) => Promise<void> | void;
  onCancel: () => void;
  isSubmitting?: boolean;
  initialValues?: HospitalFormData;
}

const colorOptions = [
  { label: "Verde", value: "#087A50" },
  { label: "Azul", value: "#3978C5" },
  { label: "Vermelho", value: "#DC5555" },
  { label: "Laranja", value: "#E9A23B" },
  { label: "Roxo", value: "#805AD5" },
];

const getCurrentMonth = () => {
  const now = new Date();

  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const emptyFormValues: HospitalFormData = {
  name: "",
  address: "",
  color: "#087A50",
  frequency: "MONTHLY",
  firstPaymentMonth: getCurrentMonth(),
  expectedPaymentDay: undefined,
};

export function HospitalForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
  initialValues,
}: HospitalFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HospitalFormData>({
    resolver: zodResolver(hospitalSchema),
    defaultValues: initialValues ?? emptyFormValues,
  });

  useEffect(() => {
    reset(initialValues ?? emptyFormValues);
  }, [initialValues, reset]);

  const handleFormSubmit = async (data: HospitalFormData) => {
    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Stack spacing={2}>
        <TextField
          fullWidth
          label="Nome do hospital"
          placeholder="Ex.: Hospital Santa Helena"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          fullWidth
          label="Endereço"
          placeholder="Rua, número, bairro e cidade"
          {...register("address")}
          error={!!errors.address}
          helperText={errors.address?.message}
        />

        <Controller
          name="color"
          control={control}
          render={({ field }) => (
            <TextField
              select
              fullWidth
              label="Cor de identificação"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
              error={!!errors.color}
              helperText={errors.color?.message}
            >
              {colorOptions.map((color) => (
                <MenuItem key={color.value} value={color.value}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        backgroundColor: color.value,
                        flexShrink: 0,
                      }}
                    />
                    {color.label}
                  </Box>
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        <Typography variant="subtitle2" sx={{ fontWeight: 700, mt: 2 }}>
          Configuração de pagamento
        </Typography>

        <Controller
          name="frequency"
          control={control}
          render={({ field }) => (
            <TextField
              select
              fullWidth
              label="Frequência de pagamento"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
              error={!!errors.frequency}
              helperText={errors.frequency?.message}
            >
              <MenuItem value="MONTHLY">Mensal</MenuItem>
              <MenuItem value="BIMONTHLY">Bimestral</MenuItem>
              <MenuItem value="QUARTERLY">Trimestral</MenuItem>
            </TextField>
          )}
        />

        <TextField
          fullWidth
          type="month"
          label="Primeiro mês previsto para pagamento"
          slotProps={{
            inputLabel: { shrink: true },
          }}
          {...register("firstPaymentMonth")}
          error={!!errors.firstPaymentMonth}
          helperText={errors.firstPaymentMonth?.message}
        />

        <TextField
          fullWidth
          type="number"
          label="Dia previsto para pagamento (opcional)"
          placeholder="Ex.: 15"
          {...register("expectedPaymentDay", {
            setValueAs: (value) => (value === "" ? undefined : Number(value)),
          })}
          error={!!errors.expectedPaymentDay}
          helperText={errors.expectedPaymentDay?.message}
        />

        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
          <Button variant="outlined" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </Button>

          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting
              ? "Salvando..."
              : initialValues
                ? "Salvar alterações"
                : "Cadastrar hospital"}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
