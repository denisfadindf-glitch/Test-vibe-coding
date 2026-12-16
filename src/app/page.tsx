import Image from "next/image";
import {
  Clock,
  Coffee,
  Flame,
  Instagram,
  MapPin,
  Phone,
  Send,
  Truck,
} from "lucide-react";

import { BookingForm } from "@/components/booking-form";
import { Button } from "@/components/ui/button";

const drinks = [
  {
    name: "Капучино",
    description: "Плотная молочная пенка, насыщенный эспрессо и какао",
    price: "250 ₽",
    image: "/images/drink-cappuccino.webp",
  },
  {
    name: "Латте",
    description: "Нежный, с бархатным молоком и красивой розеткой",
    price: "280 ₽",
    image: "/images/drink-latte.webp",
  },
  {
    name: "Эспрессо",
    description: "Классика: густой, с золотистой пенкой крема",
    price: "150 ₽",
    image: "/images/drink-espresso.webp",
  },
  {
    name: "Раф",
    description: "Сливочный, с ванилью и лёгкой карамелью",
    price: "320 ₽",
    image: "/images/drink-raf.webp",
  },
];

const advantages = [
  {
    icon: Coffee,
    title: "Зёрна из Эфиопии",
    description:
      "Отборная арабика с высокогорных плантаций — яркий вкус с ягодными нотами",
  },
  {
    icon: Flame,
    title: "Собственная обжарка",
    description:
      "Обжариваем зёрна сами, небольшими партиями — кофе всегда свежий",
  },
  {
    icon: Truck,
    title: "Бесплатная доставка",
    description: "Привезём ваш заказ бесплатно при сумме от 500 рублей",
  },
];

const galleryImages = [
  {
    image: "/images/interior-1.webp",
    alt: "Зал с уютными креслами и тёплым светом",
  },
  {
    image: "/images/interior-2.webp",
    alt: "Барная стойка с кофемашиной",
  },
  {
    image: "/images/interior-3.webp",
    alt: "Столики у окна с утренним светом",
  },
  {
    image: "/images/interior-4.webp",
    alt: "Уголок с растениями и книгами",
  },
];

const baristas = [
  {
    name: "Анна Ковалёва",
    role: "Шеф-бариста",
    description: "Собирает карты вкусов и знает всё про каждый сорт в меню",
    image: "/images/barista-1.webp",
  },
  {
    name: "Дмитрий Соколов",
    role: "Бариста",
    description: "Мастер эспрессо: каждое утро настраивает помол до идеала",
    image: "/images/barista-2.webp",
  },
  {
    name: "Мария Лебедева",
    role: "Кофе-технолог",
    description: "Отвечает за обжарку и держит вкус стабильным от партии к партии",
    image: "/images/barista-3.webp",
  },
  {
    name: "Полина Егорова",
    role: "Бариста",
    description: "Автор наших фирменных рафов и сезонных напитков",
    image: "/images/barista-4.webp",
  },
];

export default function IndexPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden">
        <Image
          src="/images/hero-coffee.webp"
          alt="Бариста готовит кофе с латте-артом"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a160a]/95 via-[#2a160a]/75 to-[#2a160a]/30" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
          <div className="max-w-xl space-y-6">
            <p className="font-medium uppercase tracking-[0.25em] text-[#fdba74]">
              Кофейня «Утренний заряд»
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-amber-50 sm:text-5xl lg:text-6xl">
              Лучший кофе в твоём районе
            </h1>
            <p className="text-lg leading-relaxed text-amber-100/85">
              Свежая обжарка каждый день: зёрна попадают в вашу чашку через
              несколько дней после обработки, сохраняя весь аромат.
            </p>
            <Button
              asChild
              size="lg"
              className="h-12 px-8 text-base font-semibold"
            >
              <a href="#menu">Посмотреть меню</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl space-y-3 text-center mx-auto">
            <p className="font-medium uppercase tracking-[0.25em] text-[#ea7317]">
              Меню
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Популярные напитки
            </h2>
            <p className="text-muted-foreground">
              Готовим на зерне сегодняшней обжарки — по вкусу можно добавить
              альтернативное молоко
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {drinks.map((drink) => (
              <article
                key={drink.name}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={drink.image}
                    alt={drink.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold">
                      {drink.name}
                    </h3>
                    <span className="whitespace-nowrap text-lg font-bold text-[#ea7317]">
                      {drink.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {drink.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-[#f1e5d3] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl space-y-3 text-center mx-auto">
            <p className="font-medium uppercase tracking-[0.25em] text-[#ea7317]">
              О нас
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Почему мы
            </h2>
            <p className="text-muted-foreground">
              Три причины заходить к нам каждое утро
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {advantages.map((item) => (
              <div key={item.title} className="space-y-4 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#2a160a] text-[#fdba74] shadow-md">
                  <item.icon className="size-7" />
                </div>
                <h3 className="font-display text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Baristas */}
      <section id="baristas" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl space-y-3 text-center mx-auto">
            <p className="font-medium uppercase tracking-[0.25em] text-[#ea7317]">
              Команда
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Наши бариста
            </h2>
            <p className="text-muted-foreground">
              Познакомьтесь с людьми, которые готовят ваш кофе каждое утро
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {baristas.map((barista) => (
              <article
                key={barista.name}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={barista.image}
                    alt={`${barista.name} — ${barista.role}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5 p-5">
                  <h3 className="font-display text-lg font-semibold">
                    {barista.name}
                  </h3>
                  <p className="text-sm font-medium text-[#ea7317]">
                    {barista.role}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {barista.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="scroll-mt-8 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 max-w-2xl space-y-3 text-center mx-auto">
            <p className="font-medium uppercase tracking-[0.25em] text-[#ea7317]">
              Атмосфера
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Наш интерьер
            </h2>
            <p className="text-muted-foreground">
              Тёплый свет, дерево и запах свежего кофе — заходите посмотреть
              вживую
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {galleryImages.map((item) => (
              <div
                key={item.image}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section
        id="booking"
        className="scroll-mt-8 bg-[#2a160a] py-20 text-amber-50 sm:py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="font-medium uppercase tracking-[0.25em] text-[#fdba74]">
              Бронирование
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Забронируйте столик
            </h2>
            <p className="leading-relaxed text-amber-100/75">
              Планируете встречу с друзьями или рабочее утро с ноутбуком?
              Оставьте заявку — придержим для вас лучший столик у окна.
            </p>
            <ul className="space-y-3 text-sm text-amber-100/85">
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-[#fdba74]" />
                Работаем каждый день с 8:00 до 22:00
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-[#fdba74]" />
                Или забронируйте по телефону: +7 (495) 123-45-67
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-[#fdba74]" />
                ул. Кофейная, 12 — в двух минутах от метро
              </li>
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1f0f05] py-12 text-amber-100/70">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6">
          <div className="space-y-3">
            <p className="font-display text-xl font-semibold text-amber-50">
              Утренний заряд
            </p>
            <p className="text-sm leading-relaxed">
              Кофейня с собственной обжаркой. Начинайте день с чашки, которая
              заряжает.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-semibold uppercase tracking-wider text-amber-50">
              Контакты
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

          <div className="space-y-3">
            <p className="font-semibold uppercase tracking-wider text-amber-50">
              Мы в соцсетях
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-amber-100/70 transition-colors hover:border-[#fdba74] hover:text-[#fdba74]"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="#"
                aria-label="Telegram"
                className="flex size-10 items-center justify-center rounded-full border border-white/15 text-amber-100/70 transition-colors hover:border-[#fdba74] hover:text-[#fdba74]"
              >
                <Send className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs sm:px-6">
          © {new Date().getFullYear()} Кофейня «Утренний заряд». Все права
          защищены.
        </div>
      </footer>
    </div>
  );
}
