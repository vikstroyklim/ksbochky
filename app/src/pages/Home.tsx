import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, BadgeCheck, Factory, FileDown, Truck, Wand2 } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import LeadModal from "@/components/leads/LeadModal";
import ModelCard from "@/components/catalog/ModelCard";
import { HERO_IMAGE, MODELS, SHAPES, SHAPE_THUMBNAILS } from "@/data/catalog";
import type { LeadPayload, LeadType } from "@/stores/leads";
import { cn } from "@/lib/utils";
import QuizSection from "@/components/home/QuizSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import PartnersSection from "@/components/home/PartnersSection";
import ExhibitionsSection from "@/components/home/ExhibitionsSection";
import ContactsSection from "@/components/home/ContactsSection";
import ComparisonSection from "@/components/home/ComparisonSection";
import GuaranteesSection from "@/components/home/GuaranteesSection";
import TeamSection from "@/components/home/TeamSection";
import CalculatorSection from "@/components/home/CalculatorSection";
import RepeatCtaSection from "@/components/home/RepeatCtaSection";

export default function Home() {
  const [leadType, setLeadType] = useState<LeadType>("quiz");
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadOptions, setLeadOptions] = useState<LeadPayload["options"] | undefined>(undefined);
  const [leadModelSlug, setLeadModelSlug] = useState<string | undefined>(undefined);

  const openLead = (type: LeadType, options?: LeadPayload["options"], modelSlug?: string) => {
    setLeadType(type);
    setLeadOptions(options);
    setLeadModelSlug(modelSlug);
    setLeadOpen(true);
  };

  const featured = useMemo(() => {
    const projects = MODELS.filter((m) => m.badges.includes("Реализованный проект"));
    return (projects.length ? projects : MODELS).slice(0, 6);
  }, []);

  const heroBadgeClass = cn(
    "border-white/20 bg-black/25 text-white shadow-crisp backdrop-blur-md",
    "px-4 py-2 text-[13px] md:text-sm",
    "transition hover:translate-y-[-1px] hover:border-white/30 hover:bg-black/35",
  );

  return (
    <div className="page-stack pb-14">
      <section className="relative min-h-[72vh] overflow-hidden border-b border-border/50 md:min-h-[78vh] lg:min-h-[82vh]">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Баня-бочка" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-bg" />
          <div className="absolute inset-0 opacity-60 mix-blend-overlay grain" />
        </div>

        <div className="relative mx-auto flex min-h-[72vh] w-full max-w-[1480px] flex-col px-4 pb-10 pt-16 md:min-h-[78vh] md:px-6 md:pb-14 md:pt-24 lg:min-h-[82vh] lg:pb-16 lg:pt-28">
          <div className="grid flex-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                <Badge tone="accent" className={heroBadgeClass}>
                  Собственное производство
                </Badge>
                <Badge tone="accent2" className={heroBadgeClass}>
                  Договор + гарантия
                </Badge>
                <Badge tone="neutral" className={heroBadgeClass}>
                  Доставка и монтаж
                </Badge>
              </div>

              <div className="grid gap-3">
                <h1 className="font-display text-[38px] font-semibold leading-[0.98] tracking-[-0.05em] text-white md:text-[56px]">
                  Баня‑бочка, которую хочется показать друзьям
                </h1>
                <p className="max-w-2xl text-[15px] text-white/80 md:text-[16px]">
                  Большой каталог форм и размеров. Поможем выбрать печь, комплектацию и подготовку участка — чтобы всё
                  встало с первого раза.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <NavLink to="/catalog">
                  <Button>
                    В каталог
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </NavLink>
                <Button
                  variant="outline"
                  className="border-white/25 bg-black/25 text-white hover:bg-black/35"
                  onClick={() => {
                    openLead("price_calc");
                  }}
                >
                  Смета за 15 минут
                </Button>
              </div>

              <div className="mt-2 grid w-full max-w-[560px] gap-2 rounded-[22px] border border-white/15 bg-black/25 p-2.5 shadow-crisp backdrop-blur md:gap-3 md:p-3 lg:mt-auto lg:p-4">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-white/70 md:text-sm">Быстрый подбор формы</div>
                <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 md:gap-1.5">
                  {SHAPES.map((s) => (
                    <NavLink key={s.key} to={`/catalog?shape=${s.key}`} className="group block min-w-0">
                      <span className="grid overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-crisp transition hover:translate-y-[-1px] hover:border-white/25 hover:bg-black/25">
                        <span className="relative aspect-[16/10] overflow-hidden">
                          <img
                            src={SHAPE_THUMBNAILS[s.key]}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                          <span className="absolute inset-x-0 bottom-0 px-2 py-1.5 md:px-2.5 md:py-2">
                            <span className="block min-w-0 truncate text-[12px] font-medium tracking-[-0.01em] text-white drop-shadow-sm md:text-[13px]">
                              {s.label}
                            </span>
                          </span>
                        </span>
                      </span>
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-end">
              <div className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-black/25 p-5 shadow-crisp backdrop-blur grain md:flex-row md:items-center md:justify-between md:gap-6 md:p-6">
                <div className="grid gap-1">
                  <div className="font-display text-[20px] font-semibold tracking-[-0.02em] text-white">
                    Скачайте PDF‑каталог
                  </div>
                  <div className="text-sm text-white/75">
                    Цены, комплектации и чеклист подготовки участка — одним файлом.
                  </div>
                </div>

                <div className="grid gap-2 md:w-[290px] md:shrink-0">
                  <Button
                    className="w-full justify-between"
                    size="sm"
                    onClick={() => {
                      openLead("catalog_pdf");
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileDown className="h-4 w-4" />
                      Скачать каталог
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-between border-white/25 bg-black/20 text-white hover:bg-black/30"
                    size="sm"
                    onClick={() => {
                      openLead("quiz");
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Wand2 className="h-4 w-4" />
                      Подбор за 60 секунд
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuizSection
        onFinish={(options) => {
          openLead("quiz", options);
        }}
      />

      <section className="mx-auto w-full max-w-[1480px] px-4 md:px-6">
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10" />
          <div className="relative grid gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="grid gap-2">
                <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Почему нам доверяют</div>
                <div className="max-w-3xl text-sm text-muted">
                  Много «красивых картинок» не гарантируют качества. Мы показываем процесс, материалы и ответственность.
                </div>
              </div>
              <Badge tone="neutral" className="bg-bg/40">
                3 причины
              </Badge>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  icon: <Factory className="h-5 w-5 text-accent" />,
                  title: "Собственное производство",
                  text: "Контролируем качество и сроки. Не перепродаём.",
                },
                {
                  icon: <BadgeCheck className="h-5 w-5 text-accent2" />,
                  title: "Договор и гарантия",
                  text: "Фиксируем комплектацию и обязательства заранее.",
                },
                {
                  icon: <Truck className="h-5 w-5 text-accent" />,
                  title: "Доставка и монтаж",
                  text: "Помогаем с логистикой и установкой под ваш участок.",
                },
              ].map((c, idx) => (
                <div
                  key={c.title}
                  className={cn(
                    "group relative grid gap-3 overflow-hidden rounded-[22px] border border-border bg-card/40 p-5 shadow-crisp transition grain",
                    "hover:translate-y-[-2px] hover:bg-card/60",
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/12 via-transparent to-accent2/12" />
                  </div>
                  <div className="relative flex items-start gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-bg/50 shadow-crisp transition group-hover:translate-y-[-1px]">
                      {c.icon}
                    </div>
                    <div className="grid gap-1">
                      <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{c.title}</div>
                      <div className="text-sm text-muted">{c.text}</div>
                    </div>
                  </div>
                  <div className="relative mt-1 flex items-center justify-between">
                    <div className="text-xs font-medium text-muted">0{idx + 1}</div>
                    <div className="h-1 w-12 rounded-full bg-gradient-to-r from-accent/70 to-accent2/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-2">
            <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Популярные модели</div>
            <div className="text-sm text-muted">Начните с этих вариантов — их выбирают чаще всего.</div>
          </div>
          <NavLink to="/catalog">
            <Button variant="outline">
              Смотреть все
              <ArrowRight className="h-4 w-4" />
            </Button>
          </NavLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m) => (
            <ModelCard key={m.slug} model={m} />
          ))}
        </div>
      </section>

      <ComparisonSection onOpenLead={openLead} />

      <GuaranteesSection onOpenLead={openLead} />

      <TeamSection />

      <CalculatorSection onOpenLead={openLead} />

      <RepeatCtaSection onOpenLead={openLead} />

      <ReviewsSection />

      <PartnersSection />

      <ExhibitionsSection />

      <ContactsSection
        onOpenLead={(type) => {
          openLead(type);
        }}
      />

      <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">FAQ</div>
          <div className="text-sm text-muted">Коротко — по самым частым вопросам.</div>
        </div>
        <div className="grid gap-3">
          {[
            {
              q: "Сколько занимает изготовление?",
              a: "В среднем 2–6 недель в зависимости от модели, печи и очереди. Срок фиксируем в договоре.",
            },
            {
              q: "Нужен ли фундамент?",
              a: "Чаще всего достаточно подготовленного основания (плиты/блоков/щебня). Подскажем по вашему участку.",
            },
            {
              q: "Можно ли выбрать комплектацию и печь?",
              a: "Да. В карточке модели есть калькулятор опций, а финальную смету уточним по вашим пожеланиям.",
            },
          ].map((it) => (
            <details
              key={it.q}
              className="group rounded-[22px] border border-border bg-card/30 p-5 shadow-crisp transition open:bg-card/40"
            >
              <summary className="cursor-pointer list-none font-medium tracking-[-0.01em]">
                <span className="font-display text-[16px] font-semibold tracking-[-0.02em]">{it.q}</span>
              </summary>
              <div className="pt-2 text-sm text-muted">{it.a}</div>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1480px] px-4 md:px-6">
        <div className="grid gap-4 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="grid gap-1">
              <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
                Хотите подбор под ваш участок?
              </div>
              <div className="text-sm text-muted">Оставьте контакты — пришлём варианты и расчёт.</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => {
                  openLead("quiz");
                }}
              >
                Подбор за 60 секунд
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  openLead("engineer_question");
                }}
              >
                Вопрос инженеру
              </Button>
            </div>
          </div>
        </div>
      </section>

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        type={leadType}
        modelSlug={leadModelSlug}
        options={leadOptions}
      />
    </div>
  );
}
