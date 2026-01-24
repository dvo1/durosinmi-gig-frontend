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

export interface ApiResponse<T> {
  statusCode: number;
  statusMessage: string;
  tokenClass: unknown | null;
  data: T;
  bankClass: unknown | null;
  alertSetting: unknown | null;
}


export interface UserDetailsData {
  firstName: string;
  lastName: string;
  apiKey: string;
}


export type UserDetailsResponse = ApiResponse<UserDetailsData>;