import { z } from "zod";

export const hospitalSchema = z.object({
  name: z.string().trim().min(1, "Informe o nome do hospital"),

  address: z.string().optional(),

  color: z.string().min(1, "Selecione uma cor de identificação"),

  frequency: z.enum(["MONTHLY", "BIMONTHLY", "QUARTERLY"], {
    error: "Selecione a frequência de pagamento",
  }),

  firstPaymentMonth: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Informe um mês válido"),

  expectedPaymentDay: z
    .number()
    .int("Informe um dia inteiro")
    .min(1, "O dia mínimo é 1")
    .max(31, "O dia máximo é 31")
    .optional(),
});

export type HospitalFormData = z.infer<typeof hospitalSchema>;
