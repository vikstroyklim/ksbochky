import { useEffect, useMemo, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  Clock3,
  DoorClosed,
  DoorOpen,
  Droplets,
  Factory,
  Flame,
  Paintbrush,
  Package,
  PlugZap,
  ShieldCheck,
  Truck,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { MODELS, getShapeLabel } from "@/data/catalog";
import { OPTION_GROUPS, type PriceDelta } from "@/data/options";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import LeadModal from "@/components/leads/LeadModal";
import { cn } from "@/lib/utils";
import { formatDays, formatRub } from "@/utils/format";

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

function formatRange(value: Range) {
  if (value.min === value.max) return formatRub(value.min);
  return `${formatRub(value.min)} – ${formatRub(value.max)}`;
}

function formatDelta(delta: PriceDelta, basePrice: number) {
  const r = toRange(delta, basePrice);
  if (r.min === 0 && r.max === 0) return "в базе";
  return `+ ${formatRange(r)}`;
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

export default function ModelPage() {
  const { slug } = useParams();
  const model = useMemo(() => MODELS.find((m) => m.slug === slug), [slug]);
  const [leadOpen, setLeadOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  const [selection, setSelection] = useState<Selection>(() => ({
    ...Object.fromEntries(OPTION_GROUPS.filter((g) => g.type === "single").map((g) => [g.key, g.choices[0]?.key ?? ""])),
  }));

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(OPTION_GROUPS.map((g) => [g.key, false])),
  );

  const optionsDelta = useMemo(() => {
    if (!model) return { min: 0, max: 0 };
    let sum: Range = { min: 0, max: 0 };
    for (const group of OPTION_GROUPS) {
      if (group.type === "single") {
        const key = selection[group.key];
        const choice = group.choices.find((c) => c.key === key);
        if (choice) sum = addRange(sum, toRange(choice.priceDelta, model.priceFrom));
      } else {
        for (const c of group.choices) {
          const raw = selection[c.key];
          const qty = c.quantity ? (typeof raw === "number" ? raw : 0) : raw === true ? 1 : 0;
          if (qty > 0) sum = addRange(sum, mulRange(toRange(c.priceDelta, model.priceFrom), qty));
        }
      }
    }
    return sum;
  }, [selection, model]);
  const total = model ? addRange({ min: model.priceFrom, max: model.priceFrom }, optionsDelta) : { min: 0, max: 0 };

  if (!model) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <div className="grid gap-4 rounded-[22px] border border-border bg-card/40 p-6 shadow-crisp">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em]">Модель не найдена</div>
          <div className="text-sm text-muted">Вернитесь в каталог и выберите другую модель.</div>
          <NavLink to="/catalog">
            <Button variant="outline">В каталог</Button>
          </NavLink>
        </div>
      </div>
    );
  }

  const gallery = model.gallery.length ? model.gallery : [model.previewImage];
  const stoveLabel = model.stove === "electric" ? "Электрическая" : "Дровяная";

  return (
    <div className="mx-auto max-w-[1480px] px-4 py-10 md:px-6">
      <div className="grid gap-8">
        <div className="flex items-center justify-between gap-3">
          <NavLink to="/catalog" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg">
            <ChevronLeft className="h-4 w-4" />
            В каталог
          </NavLink>
          <div className="hidden items-center gap-2 md:flex">
            <Badge tone="accent">Собственное производство</Badge>
            <Badge tone="accent2">Договор и гарантия</Badge>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="grid gap-3">
            <div className="overflow-hidden rounded-[28px] border border-border bg-card/30 shadow-crisp">
              <div className="relative aspect-[16/9]">
                <img src={gallery[activeImage]} alt={model.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 grid gap-2">
                  <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
                    {model.title}
                  </div>
                  <div className="max-w-2xl text-sm text-white/80">{model.subtitle}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 p-3">
                {gallery.slice(0, 3).map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "overflow-hidden rounded-xl border transition",
                      idx === activeImage ? "border-accent/50" : "border-border/60 hover:border-border",
                    )}
                  >
                    <img src={src} alt="" className="aspect-[16/10] w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 rounded-[22px] border border-border bg-card/30 p-5 shadow-crisp grain">
              <div className="grid gap-2">
                <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">Параметры</div>
                <div className="flex flex-wrap gap-2 text-xs text-muted">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-2">
                    <Users className="h-4 w-4 text-accent" /> {model.capacity} чел.
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-2">
                    {model.stove === "electric" ? (
                      <PlugZap className="h-4 w-4 text-accent2" />
                    ) : (
                      <Flame className="h-4 w-4 text-accent2" />
                    )}
                    {stoveLabel}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-2">
                    <Clock3 className="h-4 w-4 text-accent" /> {formatDays(model.leadTimeDays)}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-2">
                    Форма: {getShapeLabel(model.shape)}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/40 px-3 py-2">
                    Длина: {model.lengthM.toFixed(1)} м
                  </span>
                </div>
              </div>
              <div className="grid gap-2 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" /> Сухая древесина и контроль геометрии
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" /> Договор, гарантия, инструкция по уходу
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" /> Доставка и монтаж по договорённости
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:sticky lg:top-[92px]">
            <div className="grid gap-4 rounded-[28px] border border-border bg-card/40 p-5 shadow-crisp grain">
              <div className="grid gap-1">
                <div className="text-xs text-muted">Цена от</div>
                <div className="font-display text-3xl font-semibold tracking-[-0.04em]">{formatRub(model.priceFrom)}</div>
                <div className="text-sm text-muted">С опциями: {formatRange(total)}</div>
              </div>

              <div className="text-sm text-muted">Доп. опции — нажмите на раздел, чтобы раскрыть</div>

              <div className="grid gap-3">
                {OPTION_GROUPS.map((group) => {
                  const open = openGroups[group.key] ?? false;
                  const Icon = getGroupIcon(group.key);
                  return (
                    <div key={group.key} className="grid gap-2 rounded-[18px] border border-border bg-bg/35 p-3">
                      <button
                        type="button"
                        onClick={() => setOpenGroups((s) => ({ ...s, [group.key]: !open }))}
                        className="flex w-full items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-center gap-2 text-xs font-medium text-fg">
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
                                return (
                                  <button
                                    key={c.key}
                                    type="button"
                                    onClick={() => setSelection((s) => ({ ...s, [group.key]: c.key }))}
                                    className={cn(
                                      "flex items-start justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm transition",
                                      checked
                                        ? "border-accent/50 bg-accent/10"
                                        : "border-border bg-card/40 hover:bg-card/70",
                                    )}
                                  >
                                    <div className="grid gap-0.5">
                                      <div className="font-medium">{c.label}</div>
                                      {c.hint ? <div className="text-xs text-muted">{c.hint}</div> : null}
                                    </div>
                                    <div className="shrink-0 text-xs text-muted">{formatDelta(c.priceDelta, model.priceFrom)}</div>
                                  </button>
                                );
                              })
                            : group.choices.map((c) => {
                                const raw = selection[c.key];
                                const qty = c.quantity ? (typeof raw === "number" ? raw : 0) : raw === true ? 1 : 0;
                                const checked = c.quantity ? qty > 0 : qty === 1;

                                if (!c.quantity) {
                                  return (
                                    <button
                                      key={c.key}
                                      type="button"
                                      onClick={() => setSelection((s) => ({ ...s, [c.key]: !checked }))}
                                      className={cn(
                                        "flex items-start justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm transition",
                                        checked
                                          ? "border-accent/50 bg-accent/10"
                                          : "border-border bg-card/40 hover:bg-card/70",
                                      )}
                                    >
                                      <div className="font-medium">{c.label}</div>
                                      <div className="shrink-0 text-xs text-muted">{formatDelta(c.priceDelta, model.priceFrom)}</div>
                                    </button>
                                  );
                                }

                                return (
                                  <div
                                    key={c.key}
                                    className={cn(
                                      "flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm transition",
                                      checked
                                        ? "border-accent/50 bg-accent/10"
                                        : "border-border bg-card/40 hover:bg-card/70",
                                    )}
                                  >
                                    <div className="grid gap-0.5">
                                      <div className="font-medium">{c.label}</div>
                                      <div className="text-xs text-muted">{`${formatDelta(c.priceDelta, model.priceFrom)} / шт`}</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                          setSelection((s) => ({
                                            ...s,
                                            [c.key]: Math.max(
                                              0,
                                              (typeof s[c.key] === "number" ? (s[c.key] as number) : 0) - 1,
                                            ),
                                          }))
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
                                          setSelection((s) => ({
                                            ...s,
                                            [c.key]: (typeof s[c.key] === "number" ? (s[c.key] as number) : 0) + 1,
                                          }))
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

              <div className="grid gap-2">
                <Button onClick={() => setLeadOpen(true)}>Получить расчёт</Button>
                <NavLink to="/delivery">
                  <Button variant="outline" className="w-full">
                    Доставка и монтаж
                  </Button>
                </NavLink>
              </div>

              <div className="grid gap-2 rounded-[18px] border border-border bg-bg/30 p-4 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Factory className="h-4 w-4 text-accent" /> Производим сами, не перепродаём
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent2" /> Гарантия 24 месяца по договору
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-accent" /> Поможем с доставкой и установкой
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LeadModal
        open={leadOpen}
        onClose={() => setLeadOpen(false)}
        type="price_calc"
        modelSlug={model.slug}
        options={selection}
      />
    </div>
  );
}
