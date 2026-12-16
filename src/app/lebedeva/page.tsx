import type { Metadata } from "next";

import { BaristaProfile } from "@/components/barista-profile";
import { getBarista } from "@/lib/baristas";

const barista = getBarista("lebedeva");

export const metadata: Metadata = {
  title: `${barista.name} — ${barista.role} | Утренний заряд`,
  description: barista.tagline,
};

export default function LebedevaPage() {
  return <BaristaProfile barista={barista} />;
}
