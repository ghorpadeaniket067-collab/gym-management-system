export interface Member {
  id: number;
  name: string;
  email: string;
  contact: string;
  address: string;

  plan: string;
  amount: number;
  discount: number;
  finalAmount: number;

  attendance: number;
  feesPaid: boolean;
}
