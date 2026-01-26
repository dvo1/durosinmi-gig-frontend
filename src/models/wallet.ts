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

export interface WalletHistoryItem {
  id: number;
  amount: string;
  amountColour: string;
  balance: string;
  createdBy: string;
  createdDate: string;
  currency: string;
  date: string;
  isDeleted: boolean;
  modifiedBy: string | null;
  modifiedDate: string;
  name: string | null;
  paymentReference: string;
  reference: string;
  status: string | null;
  transType: string;
  transactionDesc: string;
  walletId: number;
}

export type WalletHistoryResponse = ApiResponse<WalletHistoryItem[]>;

export interface SectionThreeProps {
  transactions: WalletHistoryItem[];
  isLoading: boolean;
};

export interface GroupedTransactions {
  [key: string]: WalletHistoryItem[];
}

export interface TransactionListProps {
  groupedTransactions: GroupedTransactions;
  isEmpty: boolean;
  className?: string;
}

export interface CardBalanceAndMonthlyIncomeProps {
  firstName?: string;
  lastName?: string;
  isLoading?: boolean;
}


