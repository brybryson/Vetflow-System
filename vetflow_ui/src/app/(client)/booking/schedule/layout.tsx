import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schedule New Appointment | VetFlow Client Portal",
  description: "Efficient 3-step clinical intake wizard to schedule wellness care, consultations, and dental appointments for your pet with VetFlow.",
};

export default function ScheduleLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
