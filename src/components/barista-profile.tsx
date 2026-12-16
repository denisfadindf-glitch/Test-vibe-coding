import { ArrowLeft, Clock, MapPin, Phone, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Barista } from "@/lib/baristas";

export function BaristaProfile({ barista }: { barista: Barista }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/70 bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="font-display text-lg font-semibold transition-colors hover:text-[#ea7317]"
          >
            Утренний заряд
          </Link>
          <Link
            href="/#baristas"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-[#ea7317]"
          >
            <ArrowLeft className="size-4" />
            Все бариста
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-[#f1e5d3]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={barista.image}
                alt={`${barista.name} — ${barista.role}`}
                fill
                priority
                sizes="(min-width: 640px) 384px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-5">
              <p className="font-medium uppercase tracking-[0.25em] text-[#ea7317]">
                {barista.role}
              </p>
              <h1 className="font-display text-4xl font-bold sm:text-5xl">
                {barista.name}
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {barista.tagline}
              </p>
              <Button
                asChild
                size="lg"
                className="h-12 px-8 text-base font-semibold"
              >
                <Link href="/#booking">Забронировать столик</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="bg-[#2a160a] py-14 text-amber-50">
          <div className="mx-auto max-w-3xl space-y-5 px-4 text-center sm:px-6">
            <Quote className="mx-auto size-8 text-[#fdba74]" />
            <p className="font-display text-xl leading-relaxed sm:text-2xl">
              «{barista.quote}»
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                О работе
              </h2>
              {barista.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Коротко
              </h2>
              <dl className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card">
                {barista.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 px-5 py-3.5"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1f0f05] py-8 text-amber-100/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6">
          <p className="font-display text-lg font-semibold text-amber-50">
            Утренний заряд
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-[#fdba74]" />
            ул. Кофейная, 12, Москва
          </p>
          <p className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-[#fdba74]" />
            Ежедневно 8:00–22:00
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-[#fdba74]" />
            <a href="tel:+74951234567" className="hover:text-amber-50">
              +7 (495) 123-45-67
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
