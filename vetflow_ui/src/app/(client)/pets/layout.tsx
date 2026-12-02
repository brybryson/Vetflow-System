import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Pets | VetFlow Client Portal",
  description: "Architectural records of your companions. Manage core identities and official documentation within the clinical ecosystem.",
};

export default function PetsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
