export type ShiftStatus = "SCHEDULED" | "COMPLETED" | "TRANSFERRED";

export interface Shift {
  id: string;
  hospitalId: string;
  startAt: string;
  endAt: string;
  amount: number;
  status: ShiftStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
