import { mockShifts } from "./mock/shifts";
import type { Shift } from "../types/shift";

const STORAGE_KEY = "plantao-plus-shifts";

export async function getShifts(): Promise<Shift[]> {
  const storedShifts = localStorage.getItem(STORAGE_KEY);

  if (storedShifts) {
    return JSON.parse(storedShifts) as Shift[];
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockShifts));

  return mockShifts;
}

export async function createShift(shift: Shift): Promise<Shift> {
  const shifts = await getShifts();

  const updatedShifts = [...shifts, shift];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedShifts));

  return shift;
}

export async function updateShift(updatedShift: Shift): Promise<Shift> {
  const shifts = await getShifts();

  const updatedShifts = shifts.map((shift) =>
    shift.id === updatedShift.id ? updatedShift : shift,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedShifts));

  return updatedShift;
}

export async function deleteShift(shiftId: string): Promise<void> {
  const shifts = await getShifts();

  const updatedShifts = shifts.filter((shift) => shift.id !== shiftId);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedShifts));
}
