import type { Terminal } from "../models/hero";
import type { NavItemProps } from "../models/navbar";
import type { FooterSection } from "../models/footer";
import type { SidebarItem } from "../models/sidebar";

import image1 from "../assets/images/bus.png";
import image2 from "../assets/images/humans.png";
import image3 from "../assets/images/woman1.png";
import image4 from "../assets/images/woman2.png";
import type { ImageItem } from "../models/next-destination";

import {
  LocationLogo,
  HouseLogo,
  WalletSidebarLogo,
  RideSidebarLogo,
  ProfileSidebarLogo,
  SettingsSidebarLogo,
  LogoutSidebarLogo,
} from "../components/svg/wallet-icons";
import type { PaymentCardData, Transaction } from "../models/wallet";
import { TransactionTypeEnum, TransactionFilterEnum, type TransactionFilter } from "../enums";

export const navItems: NavItemProps[] = [
  { label: "Move Freely", hasDropdown: true },
  { label: "Do Freely", hasDropdown: true },
  { label: "Bus Terminals", hasDropdown: false },
  { label: "Products", hasDropdown: true },
];

export const terminals: Terminal[] = [
  { id: "1", name: "Jibowu", city: "Lagos" },
  { id: "2", name: "Utako", city: "Abuja" },
  { id: "3", name: "Iwo Road", city: "Ibadan" },
  { id: "4", name: "New Benin", city: "Benin" },
  { id: "5", name: "Onitsha", city: "Anambra" },
];

export const NextDestinationImages: ImageItem[] = [
  {
    id: 1,
    src: image2,
    alt: "humans",
    className:
      "h-65 md:h-87.5 w-35 md:w-37.5 min-[1800px]:h-105 min-[1800px]:w-45 object-cover shrink-0 rounded-4xl rounded-tl-none rounded-bl-none",
  },
  {
    id: 2,
    src: image1,
    alt: "bus",
    className:
      "h-75 md:h-105 w-60 md:w-80 min-[1800px]:h-[480px] min-[1800px]:w-96 object-cover shrink-0 rounded-4xl mb-4 md:mb-10 min-[1800px]:mb-12",
  },
  {
    id: 3,
    src: image3,
    alt: "woman",
    className:
      "h-75 md:h-105 w-60 md:w-80 min-[1800px]:h-[480px] min-[1800px]:w-96 object-cover shrink-0 rounded-4xl",
  },
  {
    id: 4,
    src: image4,
    alt: "woman",
    className:
      "h-75 md:h-105 w-60 md:w-80 min-[1800px]:h-[480px] min-[1800px]:w-96 object-cover shrink-0 rounded-4xl mb-4 md:mb-10 min-[1800px]:mb-12",
  },
];

export const footerSections: FooterSection[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Bus Terminals", href: "/terminals" },
      { label: "Become an Ambassador", href: "/ambassador" },
      { label: "Become a Captain", href: "/captain" },
    ],
  },
  {
    title: "Experience",
    links: [
      { label: "Travel and Tours", href: "/travel-tours" },
      { label: "Safety", href: "/safety" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Terms",
    links: [
      { label: "Privacy & policy", href: "/privacy" },
      { label: "Terms & Condition", href: "/terms" },
      { label: "Luggage Allowance", href: "/luggage" },
    ],
  },
];

export const socialLinks = [
  { name: "Twitter", href: "https://twitter.com", icon: "twitter" },
  { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
] as const;

export const sidebarItems: SidebarItem[] = [
  {
    id: "explore",
    label: "Explore",
    path: "/explore",
    icon: LocationLogo,
  },
  {
    id: "bookings",
    label: "Bookings",
    path: "/bookings",
    icon: HouseLogo,
  },
  {
    id: "wallet",
    label: "Wallet",
    path: "/wallet",
    icon: WalletSidebarLogo,
  },
  {
    id: "rides",
    label: "Rides",
    path: "/rides",
    icon: RideSidebarLogo,
  },
  {
    id: "profile",
    label: "Profile",
    path: "/profile",
    icon: ProfileSidebarLogo,
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    icon: SettingsSidebarLogo,
  },
];

export const sidebarLogoutItem: SidebarItem = {
  id: "logout",
  label: "Logout",
  path: "/logout",
  icon: LogoutSidebarLogo,
};



export const paymentCardsData: PaymentCardData[] = [
  {
    id: 1,
    companyName: "Penny Cars",
    amount: 24000,
    time: "12:15am",
  },
  {
    id: 2,
    companyName: "Ololade Cars",
    amount: 24000,
    time: "12:15am",
  },
  {
    id: 3,
    companyName: "Ojo Motors",
    amount: 18000,
    time: "11:30am",
  },
  {
    id: 4,
    companyName: "Swift Rides",
    amount: 32000,
    time: "10:45am",
  },
  {
    id: 5,
    companyName: "City Express",
    amount: 15000,
    time: "09:20am",
  },
];

export const transactionsData: Transaction[] = [
  {
    id: 1,
    title: "Penny Cars Payment",
    date: "27 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.INCOME,
  },
  {
    id: 2,
    title: "Withdrawal",
    date: "27 June 2023",
    time: "3:00pm",
    amount: 42000,
    type: TransactionTypeEnum.WITHDRAWAL,
  },
  {
    id: 3,
    title: "Penny Cars Payment",
    date: "27 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.INCOME,
  },
  {
    id: 4,
    title: "Penny Cars Payment",
    date: "27 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.INCOME,
  },
  {
    id: 5,
    title: "Withdrawal",
    date: "27 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.WITHDRAWAL,
  },
  {
    id: 6,
    title: "Penny Cars Payment",
    date: "3 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.INCOME,
  },
  {
    id: 7,
    title: "Withdrawal",
    date: "3 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.WITHDRAWAL,
  },
  {
    id: 8,
    title: "Penny Cars Payment",
    date: "3 June 2023",
    time: "3:00pm",
    amount: 192000,
    type: TransactionTypeEnum.INCOME,
  },
];

export const filterOptions: { label: string; value: TransactionFilter }[] = [
  { label: "All", value: TransactionFilterEnum.ALL },
  { label: "Income", value: TransactionFilterEnum.INCOME },
  { label: "Withdrawal", value: TransactionFilterEnum.WITHDRAWAL },
];


