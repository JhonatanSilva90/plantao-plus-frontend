import type { Hospital } from "../types/hospital";
import { mockHospitals } from "./mock/hospitals";

export async function getHospitals(): Promise<Hospital[]> {
  return mockHospitals;
}
