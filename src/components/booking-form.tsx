"use client";

import { Check, ChevronDown, Users } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialForm = {
  name: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
};

type FormState = typeof initialForm;
type FormErrors = Partial<Record<keyof FormState, string>>;

const fieldClasses =
  "border-white/15 bg-white/5 text-amber-50 placeholder:text-amber-100/40 focus-visible:ring-[#fb923c]";

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Укажите имя";
  if (form.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Укажите телефон полностью";
  if (!form.date) errors.date = "Выберите дату";
  if (!form.time) errors.time = "Выберите время";
  return errors;
}

export function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  }

  function reset() {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/20 text-primary">
          <Check className="size-7" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-amber-50">
          Столик забронирован!
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-amber-100/70">
          {form.name.trim()}, ждём вас {form.date} в {form.time}. Мы позвоним
          на {form.phone}, чтобы подтвердить бронь.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={reset}
          className="mt-2 border-white/25 bg-transparent text-amber-50 hover:bg-white/10 hover:text-amber-50"
        >
          Забронировать ещё раз
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="booking-name" className="text-amber-100/80">
            Имя
          </Label>
          <Input
            id="booking-name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Как к вам обращаться"
            autoComplete="name"
            className={fieldClasses}
          />
          {errors.name ? (
            <p className="text-xs text-red-300">{errors.name}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-phone" className="text-amber-100/80">
            Телефон
          </Label>
          <Input
            id="booking-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+7 (___) ___-__-__"
            autoComplete="tel"
            className={fieldClasses}
          />
          {errors.phone ? (
            <p className="text-xs text-red-300">{errors.phone}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-date" className="text-amber-100/80">
            Дата
          </Label>
          <Input
            id="booking-date"
            type="date"
            value={form.date}
            onChange={(event) => update("date", event.target.value)}
            className={`${fieldClasses} [color-scheme:dark]`}
          />
          {errors.date ? (
            <p className="text-xs text-red-300">{errors.date}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="booking-time" className="text-amber-100/80">
            Время
          </Label>
          <Input
            id="booking-time"
            type="time"
            value={form.time}
            onChange={(event) => update("time", event.target.value)}
            className={`${fieldClasses} [color-scheme:dark]`}
          />
          {errors.time ? (
            <p className="text-xs text-red-300">{errors.time}</p>
          ) : null}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label
            htmlFor="booking-guests"
            className="flex items-center gap-2 text-amber-100/80"
          >
            <Users className="size-4" />
            Количество гостей
          </Label>
          <div className="relative">
            <select
              id="booking-guests"
              value={form.guests}
              onChange={(event) => update("guests", event.target.value)}
              className={`h-9 w-full appearance-none rounded-md border border-white/15 bg-white/5 px-3 text-sm text-amber-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#fb923c] ${fieldClasses}`}
            >
              {["1", "2", "3", "4", "5", "6", "6 и больше"].map((option) => (
                <option key={option} value={option} className="bg-[#221309]">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-amber-100/60" />
          </div>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-7 h-12 w-full text-base">
        Забронировать
      </Button>
      <p className="mt-3 text-center text-xs text-amber-100/50">
        Позвоним в течение 15 минут, чтобы подтвердить бронь
      </p>
    </form>
  );
}
