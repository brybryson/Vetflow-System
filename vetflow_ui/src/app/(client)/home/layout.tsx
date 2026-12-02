import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VetFlow | Where Every Tail Matters",
  description: "Experience modern, high-precision veterinary management with automated check-ins, clinical SOAP notes, real-time inventory, and integrated revenue reporting.",
  keywords: ["veterinary clinic software", "vet OS", "clinical SOAP notes", "vet scheduling app", "VetFlow"],
  openGraph: {
    title: "VetFlow | Where Every Tail Matters",
    description: "Experience modern, high-precision veterinary management with automated check-ins, clinical SOAP notes, and smart financial workflows.",
    type: "website",
  }
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
