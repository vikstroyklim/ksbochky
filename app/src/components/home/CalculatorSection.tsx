import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Check,
  DoorClosed,
  DoorOpen,
  Droplets,
  Flame,
  Paintbrush,
  Package,
  PlugZap,
  Wind,
  type LucideIcon,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { LeadPayload, LeadType } from "@/stores/leads";
import { MODELS, SHAPES, SHAPE_THUMBNAILS, type ShapeKey } from "@/data/catalog";
import { OPTION_GROUPS, type PriceDelta } from "@/data/options";
import { cn } from "@/lib/utils";
import { formatRub } from "@/utils/format";

type Selection = Record<string, string | boolean | number>;

type Range = { min: number; max: number };

function addRange(a: Range, b: Range): Range {
  return { min: a.min + b.min, max: a.max + b.max };
}

function mulRange(r: Range, qty: number): Range {
  return { min: r.min * qty, max: r.max * qty };
}

function toRange(delta: PriceDelta, basePrice: number): Range {
  if (delta.kind === "fixed") return { min: delta.value, max: delta.value };
  if (delta.kind === "percent") {
    const v = Math.round((basePrice * delta.percent) / 100);
    return { min: v, max: v };
  }
  return { min: delta.min, max: delta.max };
}

function sumOptions(selection: Selection, basePrice: number): Range {
  let sum: Range = { min: 0, max: 0 };
  for (const group of OPTION_GROUPS) {
    if (group.type === "single") {
      const key = selection[group.key];
      const choice = group.choices.find((c) => c.key === key);
      if (choice) sum = addRange(sum, toRange(choice.priceDelta, basePrice));
    } else {
      for (const c of group.choices) {
        const raw = selection[c.key];
        const qty = c.quantity ? (typeof raw === "number" ? raw : 0) : raw === true ? 1 : 0;
        if (qty > 0) sum = addRange(sum, mulRange(toRange(c.priceDelta, basePrice), qty));
      }
    }
  }
  return sum;
}

function formatRange(value: Range) {
  if (value.min === value.max) return formatRub(value.min);
  return `${formatRub(value.min)} – ${formatRub(value.max)}`;
}

const GROUP_ICONS: Record<string, LucideIcon> = {
  entrance: DoorOpen,
  doors_windows: DoorClosed,
  steam_room: Flame,
  electric_light: PlugZap,
  shower_water: Droplets,
  finish_treatment: Paintbrush,
  storage_furniture: Package,
  chimney_roof: Wind,
  windows: DoorClosed,
};

function getGroupIcon(key: string): LucideIcon {
  return GROUP_ICONS[key] ?? Package;
}

export default function CalculatorSection({
  onOpenLead,
}: {
  onOpenLead: (type: LeadType, options?: LeadPayload["options"], modelSlug?: string) => void;
}) {
  const [shapeKey, setShapeKey] = useState<ShapeKey>(() => MODELS[0]?.shape ?? "barrel");
  const shapeModels = useMemo(() => MODELS.filter((m) => m.shape === shapeKey), [shapeKey]);

  const [modelSlug, setModelSlug] = useState(() => shapeModels[0]?.slug ?? MODELS[0]?.slug ?? "");
  const model = useMemo(() => MODELS.find((m) => m.slug === modelSlug), [modelSlug]);

  useEffect(() => {
    const next = shapeModels[0]?.slug;
    if (!next) return;
    setModelSlug((prev) => (shapeModels.some((m) => m.slug === prev) ? prev : next));
  }, [shapeModels]);

  const [selection, setSelection] = useState<Selection>(() => ({
    ...Object.fromEntries(OPTION_GROUPS.filter((g) => g.type === "single").map((g) => [g.key, g.choices[0]?.key ?? ""])),
  }));

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(OPTION_GROUPS.map((g) => [g.key, false])),
  );

  const basePrice = model?.priceFrom ?? 0;
  const optionsDelta = useMemo(() => sumOptions(selection, basePrice), [selection, basePrice]);
  const total = addRange({ min: basePrice, max: basePrice }, optionsDelta);

  if (!model) return null;

  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Калькулятор стоимости</div>
          <div className="max-w-3xl text-sm text-muted">Соберите примерную комплектацию и отправьте запрос на точную смету.</div>
        </div>
        <Badge tone="accent2">Предварительно</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="grid gap-4 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Шаг 1</div>
            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">Выберите форму</div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SHAPES.map((s) => {
                const active = s.key === shapeKey;
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setShapeKey(s.key)}
                    className={cn(
                      "group relative overflow-hidden rounded-[18px] border bg-card/40 text-left shadow-crisp transition",
                      active ? "border-accent/50 ring-2 ring-accent/20" : "border-border hover:border-border/80",
                    )}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={SHAPE_THUMBNAILS[s.key]}
                        alt={s.label}
                        className={cn(
                          "h-full w-full object-cover transition duration-300",
                          active ? "scale-[1.06]" : "group-hover:scale-[1.02]",
                        )}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      {active ? (
                        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2 py-1 text-xs font-medium text-white">
                          <Check className="h-3.5 w-3.5" />
                          Выбрано
                        </div>
                      ) : null}
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="text-sm font-semibold tracking-[-0.02em] text-white">{s.label}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Шаг 2</div>
            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">Выберите размер</div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {shapeModels.map((m) => {
                const active = m.slug === modelSlug;
                return (
                  <button
                    key={m.slug}
                    type="button"
                    onClick={() => setModelSlug(m.slug)}
                    className={cn(
                      "grid gap-2 rounded-[18px] border bg-card/40 p-4 text-left shadow-crisp transition",
                      active ? "border-accent/50 bg-accent/10" : "border-border hover:bg-card/70",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="grid gap-0.5">
                        <div className="font-medium tracking-[-0.02em]">{m.title}</div>
                        <div className="text-xs text-muted">{m.subtitle}</div>
                      </div>
                      {active ? <Check className="h-4 w-4 shrink-0 text-accent" /> : null}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-muted">
                      <span className="inline-flex items-center rounded-full border border-border bg-bg/40 px-2 py-1">
                        {m.lengthM.toFixed(1)} м
                      </span>
                      <span className="inline-flex items-center rounded-full border border-border bg-bg/40 px-2 py-1">
                        {m.capacity} чел.
                      </span>
                    </div>
                    <div className="text-sm text-muted">от {formatRub(m.priceFrom)}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-sm text-muted">Доп. опции — нажмите на раздел, чтобы раскрыть</div>

          <div className="grid gap-3">
            {OPTION_GROUPS.map((group) => {
              const open = openGroups[group.key] ?? false;
              const Icon = getGroupIcon(group.key);
              return (
                <div key={group.key} className="grid gap-2 rounded-[22px] border border-border bg-bg/35 p-5">
                  <button
                    type="button"
                    onClick={() => setOpenGroups((s) => ({ ...s, [group.key]: !open }))}
                    className="flex w-full items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-2 font-medium">
                      <Icon className="h-4 w-4 text-muted" />
                      <span>{group.label}</span>
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <div className="text-xs text-muted">{open ? "Скрыть" : "Раскрыть"}</div>
                      <ChevronDown className={cn("h-4 w-4 text-muted transition", open ? "rotate-180" : "rotate-0")} />
                    </div>
                  </button>
                  {open ? (
                    <div className="grid gap-2">
                      {group.type === "single"
                        ? group.choices.map((c) => {
                            const checked = selection[group.key] === c.key;
                            const delta = toRange(c.priceDelta, basePrice);
                            return (
                              <button
                                key={c.key}
                                type="button"
                                onClick={() => setSelection((s) => ({ ...s, [group.key]: c.key }))}
                                className={cn(
                                  "flex items-start justify-between gap-3 rounded-[18px] border px-4 py-3 text-left text-sm transition",
                                  checked ? "border-accent/50 bg-accent/10" : "border-border bg-card/40 hover:bg-card/70",
                                )}
                              >
                                <div className="grid gap-0.5">
                                  <div className="font-medium">{c.label}</div>
                                  {c.hint ? <div className="text-xs text-muted">{c.hint}</div> : null}
                                </div>
                                <div className="shrink-0 text-xs text-muted">
                                  {delta.min === 0 && delta.max === 0 ? "в базе" : `+ ${formatRange(delta)}`}
                                </div>
                              </button>
                            );
                          })
                        : group.choices.map((c) => {
                            const raw = selection[c.key];
                            const qty = c.quantity ? (typeof raw === "number" ? raw : 0) : raw === true ? 1 : 0;
                            const checked = c.quantity ? qty > 0 : qty === 1;
                            const delta = toRange(c.priceDelta, basePrice);

                            if (!c.quantity) {
                              return (
                                <button
                                  key={c.key}
                                  type="button"
                                  onClick={() => setSelection((s) => ({ ...s, [c.key]: !checked }))}
                                  className={cn(
                                    "flex items-start justify-between gap-3 rounded-[18px] border px-4 py-3 text-left text-sm transition",
                                    checked ? "border-accent/50 bg-accent/10" : "border-border bg-card/40 hover:bg-card/70",
                                  )}
                                >
                                  <div className="font-medium">{c.label}</div>
                                  <div className="shrink-0 text-xs text-muted">{`+ ${formatRange(delta)}`}</div>
                                </button>
                              );
                            }

                            return (
                              <div
                                key={c.key}
                                className={cn(
                                  "flex items-center justify-between gap-3 rounded-[18px] border px-4 py-3 text-left text-sm transition",
                                  checked ? "border-accent/50 bg-accent/10" : "border-border bg-card/40 hover:bg-card/70",
                                )}
                              >
                                <div className="grid gap-0.5">
                                  <div className="font-medium">{c.label}</div>
                                  <div className="text-xs text-muted">{`+ ${formatRange(delta)} / шт`}</div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      setSelection((s) => {
                                        const prev = s[c.key];
                                        const prevNum = typeof prev === "number" ? prev : 0;
                                        return { ...s, [c.key]: Math.max(0, prevNum - 1) };
                                      })
                                    }
                                    disabled={qty <= 0}
                                    className="w-9 px-0"
                                  >
                                    −
                                  </Button>
                                  <div className="w-8 text-center text-sm tabular-nums">{qty}</div>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      setSelection((s) => {
                                        const prev = s[c.key];
                                        const prevNum = typeof prev === "number" ? prev : 0;
                                        return { ...s, [c.key]: prevNum + 1 };
                                      })
                                    }
                                    className="w-9 px-0"
                                  >
                                    +
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8 lg:sticky lg:top-[92px]">
          <div className="grid gap-1">
            <div className="text-xs text-muted">Итого ориентировочно</div>
            <div className="font-display text-3xl font-semibold tracking-[-0.04em]">{formatRange(total)}</div>
            <div className="text-sm text-muted">
              База: {formatRub(basePrice)} · Опции: {formatRange(optionsDelta)}
            </div>
          </div>

          <div className="grid gap-3 rounded-[22px] border border-border bg-bg/35 p-5">
            <div className="font-medium">Что дальше</div>
            <div className="text-sm text-muted">
              Мы уточним детали (участок, доставка, печь) и пришлём финальную смету с договором.
            </div>
            <Button onClick={() => onOpenLead("price_calc", selection, model.slug)} className="w-full justify-between">
              Получить смету
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => onOpenLead("engineer_question")} className="w-full">
              Вопрос инженеру
            </Button>
          </div>

          <div className="text-xs text-muted">
            Цена ориентировочная и зависит от текущих материалов, удалённости доставки и выбранной модели.
          </div>
        </div>
      </div>
    </section>
  );
}
