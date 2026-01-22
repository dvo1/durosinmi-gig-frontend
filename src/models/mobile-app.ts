import type React from "react";

export interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  togglePosition?: "left" | "right";
  connectorPosition?: "left" | "right";
  onToggle?: (isOn: boolean) => void;
}
