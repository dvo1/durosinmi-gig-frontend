export const TabEnum = {
  BOOK: "book",
  HIRE: "hire",
} as const;
export type Tab = (typeof TabEnum)[keyof typeof TabEnum];

export const DropdownEnum = {
  ADULTS: "adults",
  CHILDREN: "children",
  DEPARTURE: "departure",
  ARRIVAL: "arrival",
} as const;
export type Dropdown = (typeof DropdownEnum)[keyof typeof DropdownEnum];

export const MobileEnumTab = {
  BOOKINGS: "bookings",
  HIRE: "hire"
} as const;
export type EnumTab = (typeof MobileEnumTab)[keyof typeof MobileEnumTab];

export const TransactionTypeEnum = {
  INCOME: "income",
  WITHDRAWAL: "withdrawal",
} as const;
export type TransactionType = (typeof TransactionTypeEnum)[keyof typeof TransactionTypeEnum];

export const TransactionFilterEnum = {
  ALL: "all",
  INCOME: "income",
  WITHDRAWAL: "withdrawal",
} as const;
export type TransactionFilter = (typeof TransactionFilterEnum)[keyof typeof TransactionFilterEnum];

export const TransactionTypeApiEnum = {
  CREDIT: "Credit",
  DEBIT: "Debit",
} as const;
