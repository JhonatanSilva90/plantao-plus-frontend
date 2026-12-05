import type { Hospital } from "../../types/hospital";

export const mockHospitals: Hospital[] = [
  // Seus três hospitais aqui
  {
    id: "1",
    name: "Hospital Santa Helena",
    address: "Rua das Flores, 123",
    color: "#DC5555",
    paymentConfig: {
      frequency: "MONTHLY",
      firstPaymentMonth: "2027-01",
      expectedPaymentDay: 15,
    },
  },
  {
    id: "2",
    name: "Hospital São Lucas",
    address: "Avenida Brasil, 456",
    color: "#E9A23B",
    paymentConfig: {
      frequency: "BIMONTHLY",
      firstPaymentMonth: "2027-01",
      expectedPaymentDay: 15,
    },
  },
  {
    id: "3",
    name: "Hospital Vida Nova",
    address: "Praça da Liberdade, 789",
    color: "#3978C5",
    paymentConfig: {
      frequency: "QUARTERLY",
      firstPaymentMonth: "2027-01",
      expectedPaymentDay: 10,
    },
  },
];
