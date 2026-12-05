import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shiftSchema, type ShiftFormData } from "../schemas/shiftSchema";
import { MenuItem, TextField, Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { getHospitals } from "../../../services/hospitalService";
import type { Hospital } from "../../../types/hospital";

interface ShiftFormProps {
  initialDate: string;
  initialValues?: ShiftFormData;
  onSubmit: (data: ShiftFormData) => Promise<void> | void;
  onCancel: () => void;
}

const emptyFormValues: ShiftFormData = {
  hospitalId: "",
  startDate: "",
  startTime: "",
  endDate: "",
  endTime: "",
  amount: 0,
  notes: "",
};

export function ShiftForm({
  initialDate,
  initialValues,
  onSubmit,
  onCancel,
}: ShiftFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShiftFormData>({
    resolver: zodResolver(shiftSchema),
    defaultValues: emptyFormValues,
  });

  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  useEffect(() => {
    if (initialValues) {
      reset(initialValues);
    } else {
      reset({
        ...emptyFormValues,
        startDate: initialDate,
      });
    }
  }, [initialValues, initialDate, reset]);

  useEffect(() => {
    getHospitals().then(setHospitals);
  }, []);

  const handleFormSubmit = async (data: ShiftFormData) => {
    await onSubmit(data);

    reset({
      ...emptyFormValues,
      startDate: initialDate,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Stack spacing={2}>
        <Controller
          name="hospitalId"
          control={control}
          render={({ field }) => (
            <TextField
              select
              fullWidth
              label="Hospital"
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
              error={!!errors.hospitalId}
              helperText={errors.hospitalId?.message}
            >
              {hospitals.map((hospital) => (
                <MenuItem key={hospital.id} value={hospital.id}>
                  {hospital.name}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        <TextField
          fullWidth
          type="date"
          label="Data de início"
          slotProps={{ inputLabel: { shrink: true } }}
          {...register("startDate")}
          error={!!errors.startDate}
          helperText={errors.startDate?.message}
        />

        <TextField
          fullWidth
          type="time"
          label="Horário de início"
          slotProps={{ inputLabel: { shrink: true } }}
          {...register("startTime")}
          error={!!errors.startTime}
          helperText={errors.startTime?.message}
        />

        <TextField
          fullWidth
          type="date"
          label="Data de término"
          slotProps={{ inputLabel: { shrink: true } }}
          {...register("endDate")}
          error={!!errors.endDate}
          helperText={errors.endDate?.message}
        />

        <TextField
          fullWidth
          type="time"
          label="Horário de término"
          slotProps={{ inputLabel: { shrink: true } }}
          {...register("endTime")}
          error={!!errors.endTime}
          helperText={errors.endTime?.message}
        />

        <TextField
          fullWidth
          type="number"
          label="Valor do plantão (R$)"
          {...register("amount", { valueAsNumber: true })}
          error={!!errors.amount}
          helperText={errors.amount?.message}
        />

        <TextField
          fullWidth
          multiline
          rows={3}
          label="Observações"
          placeholder="Adicione informações sobre o plantão..."
          {...register("notes")}
          error={!!errors.notes}
          helperText={errors.notes?.message}
        />

        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
          <Button variant="outlined" onClick={onCancel}>
            Cancelar
          </Button>

          <Button type="submit" variant="contained">
            {initialValues ? "Salvar alterações" : "Salvar plantão"}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
}
