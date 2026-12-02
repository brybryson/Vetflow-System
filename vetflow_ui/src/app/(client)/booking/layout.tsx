import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Bookings | VetFlow Client Portal",
  description: "View your pet's appointment history and schedule new clinical visits through the VetFlow client booking portal.",
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
