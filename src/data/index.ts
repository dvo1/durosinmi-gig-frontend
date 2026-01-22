import type { Terminal } from "../models/Hero";
import type { NavItemProps } from "../models/Navbar";


import image1 from "../assets/images/bus.png";
import image2 from "../assets/images/humans.png";
import image3 from "../assets/images/woman1.png";
import image4 from "../assets/images/woman2.png";
import type { ImageItem } from "../models/next-destination";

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

