export type ShiftStatus = "SCHEDULED" | "COMPLETED" | "TRANSFERRED";

export type PaymentRecipient = "SELF" | "OTHER";

export interface Shift {
  id: string;
  hospitalId: string;
  startAt: string;
  endAt: string;
  amount: number;
  status: ShiftStatus;
  paymentRecipient?: PaymentRecipient;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
