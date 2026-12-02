import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register Companion | VetFlow Client Portal",
  description: "Schedule intake, preventative care, and clinical registration for your companion pet.",
};

export default function RegisterPetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
