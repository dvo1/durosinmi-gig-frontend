import type { TransactionType } from "../enums";

export interface PaymentCardData {
  id?: number;
  companyName: string;
  amount: number;
  time: string;
}

export interface Transaction {
  id: number;
  title: string;
  date: string;
  time: string;
  amount: number;
  type: TransactionType;
}

