import { mockShifts } from "./mock/shifts";
import type { Shift } from "../types/shift";

export async function getShifts(): Promise<Shift[]> {
  return mockShifts;
}
