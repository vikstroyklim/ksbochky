import { BadgeCheck, Check, ChevronDown, Clock3, TreePine, Truck, Users, Wallet, X } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const COMPETITORS = [
  { key: "us", label: "Мы", highlight: true },
  { key: "private", label: "Частники", highlight: false },
  { key: "reseller", label: "Перекупщики", highlight: false },
  { key: "smallshop", label: "Небольшой цех", highlight: false },
] as const;

const POINTS: Array<{
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: Record<(typeof COMPETITORS)[number]["key"], string>;
  positiveKeys?: Array<(typeof COMPETITORS)[number]["key"]>;
}> = [
  {
    title: "Договор и гарантия",
    icon: BadgeCheck,
    items: {
      us: "Фиксируем комплектацию и сроки, гарантия прописана.",
      private: "Зависит от человека: часто без гарантийных обязательств.",
      reseller: "Гарантия может быть, но производитель не всегда прозрачен.",
      smallshop: "Чаще есть договор, но условия и сроки зависят от загрузки.",
    },
    positiveKeys: ["us", "smallshop"],
  },
  {
    title: "Качество и материалы",
    icon: TreePine,
    items: {
      us: "Понятные материалы и контроль сборки на производстве.",
      private: "Качество нестабильно: зависит от партии и опыта мастера.",
      reseller: "Материалы часто «по наличию», сложно проверить заранее.",
      smallshop: "Могут делать качественно, но контроль и стандарты не всегда стабильны.",
    },
    positiveKeys: ["us"],
  },
  {
    title: "Сроки и ответственность",
    icon: Clock3,
    items: {
      us: "Сроки фиксируем и держим на стороне производства и логистики.",
      private: "Может затянуться из-за сезона, болезни, параллельных объектов.",
      reseller: "Зависит от стороннего цеха — переносы случаются чаще.",
      smallshop: "Сроки часто завязаны на небольшую команду и очередь.",
    },
    positiveKeys: ["us"],
  },
  {
    title: "Доставка и монтаж",
    icon: Truck,
    items: {
      us: "Организуем доставку и монтаж «под ключ», подскажем по основанию.",
      private: "Часто без монтажа или «по знакомым» без ответственности.",
      reseller: "Логистика может быть через подрядчиков, контроль слабее.",
      smallshop: "Иногда делают монтаж, но география и ресурсы ограничены.",
    },
    positiveKeys: ["us"],
  },
  {
    title: "Прозрачность сметы",
    icon: Wallet,
    items: {
      us: "Смета по модели и опциям, без сюрпризов на финале.",
      private: "Часто многое «по месту» — итоговая цена может вырасти.",
      reseller: "Наценки и состав работ не всегда очевидны.",
      smallshop: "Может быть прозрачно, но редко есть единый прайс по опциям.",
    },
    positiveKeys: ["us", "smallshop"],
  },
  {
    title: "Сервис после покупки",
    icon: Users,
    items: {
      us: "Остаёмся на связи: консультации по эксплуатации и обслуживанию.",
      private: "После сдачи объекта связаться может быть сложнее.",
      reseller: "Ответственность «размыта» между продавцом и производством.",
      smallshop: "Зависит от команды, но часто ограничено временем и ресурсами.",
    },
    positiveKeys: ["us"],
  },
];

export default function ComparisonSection({
  onOpenLead,
}: {
  onOpenLead: (type: "engineer_question") => void;
}) {
  const gridCols = "md:grid-cols-[minmax(220px,1.25fr)_repeat(4,minmax(0,1fr))]";
  const total = POINTS.length;
  const usScore = POINTS.filter((p) => p.positiveKeys?.includes("us")).length;

  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Сравнение с альтернативами</div>
          <div className="max-w-3xl text-sm text-muted">
            Коротко сравнили наш подход с типовыми вариантами на рынке — по ключевым критериям, которые влияют на итог.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent2">Мы: {usScore}/{total}</Badge>
          <Badge tone="neutral" className="bg-bg/35">
            4 варианта
          </Badge>
        </div>
      </div>

      <div className="grid gap-3">
        <div className="rounded-[26px] border border-border bg-card/30 p-4 shadow-crisp grain md:p-5">
          <div className="grid gap-2">
            <div
              className={cn(
                "z-20 hidden items-center gap-2 rounded-[20px] border border-border bg-bg/35 px-4 py-3 shadow-crisp backdrop-blur md:sticky md:top-[88px] md:grid",
                gridCols,
              )}
            >
              <div className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Критерий</div>
              {COMPETITORS.map((c) => (
                <div
                  key={c.key}
                  className={cn(
                    "relative overflow-hidden rounded-[16px] border border-border bg-bg/35 px-3 py-2 text-center text-xs font-medium uppercase tracking-[0.16em] text-muted",
                    c.highlight ? "border-accent2/25 text-fg" : "",
                  )}
                >
                  {c.highlight ? (
                    <div className="pointer-events-none absolute inset-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/18 via-transparent to-accent2/18" />
                      <div className="absolute -left-16 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-fg/10 to-transparent" />
                    </div>
                  ) : null}
                  {c.label}
                </div>
              ))}
            </div>

            {POINTS.map((p) => (
              <details
                key={p.title}
                className="group relative overflow-hidden rounded-[20px] border border-border bg-bg/25 shadow-crisp transition hover:border-accent/25 open:border-accent2/25 open:bg-bg/35"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100 group-open:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10" />
                </div>

                <summary className={cn("relative grid cursor-pointer list-none items-center gap-3 px-4 py-3", gridCols)}>
                  {(() => {
                    const LeftIcon = p.icon;
                    return (
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-bg/40 shadow-crisp">
                            <LeftIcon className="h-5 w-5 text-accent" />
                          </div>
                          <div className="grid gap-0.5">
                            <div className="font-display text-[16px] font-semibold tracking-[-0.02em]">{p.title}</div>
                            <div className="text-xs text-muted md:hidden">Нажмите, чтобы посмотреть детали</div>
                          </div>
                        </div>
                        <div className="hidden items-center gap-2 md:flex">
                          <div className="text-xs font-medium text-muted">Детали</div>
                          <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180" />
                        </div>
                        <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180 md:hidden" />
                      </div>
                    );
                  })()}

                  {COMPETITORS.map((c) => {
                    const positive = p.positiveKeys?.includes(c.key) ?? false;
                    const Icon = positive ? Check : X;
                    return (
                      <div
                        key={c.key}
                        className={cn(
                          "hidden items-center justify-center rounded-[16px] border border-border bg-bg/35 px-3 py-2 transition md:flex",
                          c.highlight ? "border-accent2/25 bg-gradient-to-br from-accent/14 via-transparent to-accent2/14" : "",
                          positive ? "text-accent2" : "text-muted",
                        )}
                      >
                        <Icon className={cn("h-4 w-4", positive ? "drop-shadow-[0_0_14px_rgba(0,0,0,0.0)]" : "")} />
                      </div>
                    );
                  })}

                  <div className="grid grid-cols-4 gap-2 md:hidden">
                    {COMPETITORS.map((c) => {
                      const positive = p.positiveKeys?.includes(c.key) ?? false;
                      const Icon = positive ? Check : X;
                      return (
                        <div
                          key={c.key}
                          className={cn(
                            "flex items-center justify-center rounded-[14px] border border-border bg-bg/35 py-2",
                            c.highlight ? "border-accent2/25 bg-gradient-to-br from-accent/14 via-transparent to-accent2/14" : "",
                            positive ? "text-accent2" : "text-muted",
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                      );
                    })}
                  </div>
                </summary>

                <div className="relative grid gap-3 px-4 pb-4">
                  <div className="grid gap-3 md:grid-cols-4">
                    {COMPETITORS.map((c) => {
                      const positive = p.positiveKeys?.includes(c.key) ?? false;
                      const Icon = positive ? Check : X;
                      return (
                        <div
                          key={c.key}
                          className={cn(
                            "grid gap-2 rounded-[18px] border border-border bg-bg/35 p-4",
                            c.highlight ? "border-accent2/25 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10" : "",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{c.label}</div>
                            <Icon className={cn("h-4 w-4", positive ? "text-accent2" : "text-muted")} />
                          </div>
                          <div className="text-sm text-muted">{p.items[c.key]}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[26px] border border-border bg-card/30 p-6 shadow-crisp grain">
        <div className="grid gap-1">
          <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">Нужны детали под ваш участок?</div>
          <div className="text-sm text-muted">Инженер подскажет по модели, печи, основанию и смете.</div>
        </div>
        <Button onClick={() => onOpenLead("engineer_question")} className="justify-center">
          Вопрос инженеру
        </Button>
      </div>
    </section>
  );
}
