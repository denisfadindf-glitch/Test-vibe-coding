import type { Metadata } from "next";

import { BaristaProfile } from "@/components/barista-profile";
import { getBarista } from "@/lib/baristas";

const barista = getBarista("kovaleva");

export const metadata: Metadata = {
  title: `${barista.name} — ${barista.role} | Утренний заряд`,
  description: barista.tagline,
};

export default function KovalevaPage() {
  return <BaristaProfile barista={barista} />;
}
