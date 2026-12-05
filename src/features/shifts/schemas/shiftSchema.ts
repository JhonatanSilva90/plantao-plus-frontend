import { z } from "zod";

export const shiftSchema = z
  .object({
    hospitalId: z.string().min(1, "Selecione um hospital"),
    startDate: z.iso.date("Informe uma data de início válida"),
    startTime: z.iso.time({ precision: -1 }),
    endDate: z.iso.date("Informe uma data de término válida"),
    endTime: z.iso.time({ precision: -1 }),
    amount: z
      .number({ error: "Informe o valor do plantão" })
      .positive("O valor deve ser maior que zero"),

    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      const startAt = new Date(`${data.startDate}T${data.startTime}`);
      const endAt = new Date(`${data.endDate}T${data.endTime}`);

      return endAt > startAt;
    },
    {
      message: "O término deve ser posterior ao início",
      path: ["endTime"],
    },
  );

export type ShiftFormData = z.infer<typeof shiftSchema>;
