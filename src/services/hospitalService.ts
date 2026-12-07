import type { Hospital } from "../types/hospital";
import { mockHospitals } from "./mock/hospitals";

const STORAGE_KEY = "plantao-plus-hospitals";

export async function getHospitals(): Promise<Hospital[]> {
  const storedHospitals = localStorage.getItem(STORAGE_KEY);

  if (storedHospitals) {
    return JSON.parse(storedHospitals) as Hospital[];
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockHospitals));

  return mockHospitals;
}

export async function createHospital(hospital: Hospital): Promise<Hospital> {
  const hospitals = await getHospitals();
  const updatedHospitals = [...hospitals, hospital];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHospitals));

  return hospital;
}

export async function updateHospital(
  updatedHospital: Hospital,
): Promise<Hospital> {
  const hospitals = await getHospitals();

  const updatedHospitals = hospitals.map((hospital) =>
    hospital.id === updatedHospital.id ? updatedHospital : hospital,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHospitals));

  return updatedHospital;
}
