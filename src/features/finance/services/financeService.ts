import dayjs from "dayjs";
import type { Shift } from "../../../types/shift";

export interface FinanceShifts {
  completed: Shift[];
  scheduled: Shift[];
}

export function getFinanceShifts(
  shifts: Shift[],
  selectedMonth: string,
): FinanceShifts {
  const completed = shifts.filter(
    (shift) =>
      shift.status === "COMPLETED" &&
      dayjs(shift.startAt).format("YYYY-MM") === selectedMonth,
  );

  const scheduled = shifts.filter(
    (shift) =>
      shift.status === "SCHEDULED" &&
      dayjs(shift.startAt).format("YYYY-MM") === selectedMonth,
  );

  return { completed, scheduled };
}
