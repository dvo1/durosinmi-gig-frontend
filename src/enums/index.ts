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
} 
export type EnumTab = (typeof MobileEnumTab)[keyof typeof MobileEnumTab];
