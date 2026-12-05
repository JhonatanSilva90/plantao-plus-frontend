export type PaymentFrequency = "MONTHLY" | "BIMONTHLY" | "QUARTERLY";

export interface Hospital {
  id: string;
  name: string;
  address?: string;
  color: string;
  paymentConfig: {
    frequency: PaymentFrequency;
    firstPaymentMonth: string;
    expectedPaymentDay?: number;
  };
}
