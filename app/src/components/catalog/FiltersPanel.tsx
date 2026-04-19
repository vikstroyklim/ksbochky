import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { SHAPES, type ShapeKey, type StoveType } from "@/data/catalog";
import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { CatalogFilters } from "@/hooks/useCatalogFilters";

function ToggleChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-2 text-xs font-medium tracking-[-0.01em] transition",
        active ? "border-accent/40 bg-accent/15 text-fg" : "border-border bg-card/50 text-muted hover:bg-card/80",
      )}
    >
      {children}
    </button>
  );
}

export default function FiltersPanel({
  filters,
  toggleShape,
  setFilter,
  reset,
  resultsCount,
  onDone,
}: {
  filters: CatalogFilters;
  toggleShape: (shape: ShapeKey) => void;
  setFilter: (key: string, value: string | number | boolean | undefined) => void;
  reset: () => void;
  resultsCount: number;
  onDone?: () => void;
}) {
  const hasAny =
    filters.shapes.length ||
    filters.stove ||
    filters.terrace !== undefined ||
    filters.panoramic !== undefined ||
    filters.capacityMin !== undefined ||
    filters.lengthMin !== undefined ||
    filters.lengthMax !== undefined ||
    filters.priceMin !== undefined ||
    filters.priceMax !== undefined;

  return (
    <div className="grid gap-4 rounded-[22px] border border-border bg-card/40 p-4 shadow-crisp grain">
      <div className="flex items-start justify-between gap-3">
        <div className="grid gap-1">
          <div className="inline-flex items-center gap-2 font-display text-[16px] font-semibold tracking-[-0.02em]">
            <SlidersHorizontal className="h-4 w-4 text-accent" />
            Фильтры
          </div>
          <div className="text-xs text-muted">Найдено: {resultsCount}</div>
        </div>
        <button
          type="button"
          onClick={reset}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium shadow-crisp transition",
            hasAny ? "border-border bg-bg/40 text-fg hover:bg-card" : "border-border/60 bg-bg/20 text-muted opacity-60",
          )}
          disabled={!hasAny}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Сброс
        </button>
      </div>

      <div className="grid gap-2">
        <div className="text-xs font-medium text-fg">Форма</div>
        <div className="flex flex-wrap gap-2">
          {SHAPES.map((s) => (
            <ToggleChip key={s.key} active={filters.shapes.includes(s.key)} onClick={() => toggleShape(s.key)}>
              {s.label}
            </ToggleChip>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <div className="text-xs font-medium text-fg">Печь</div>
        <div className="flex flex-wrap gap-2">
          {(["wood", "electric"] as StoveType[]).map((k) => (
            <ToggleChip key={k} active={filters.stove === k} onClick={() => setFilter("stove", filters.stove === k ? undefined : k)}>
              {k === "wood" ? "Дровяная" : "Электрическая"}
            </ToggleChip>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        <div className="text-xs font-medium text-fg">Особенности</div>
        <div className="flex flex-wrap gap-2">
          <ToggleChip
            active={filters.terrace === true}
            onClick={() => setFilter("terrace", filters.terrace === true ? undefined : true)}
          >
            Терраса
          </ToggleChip>
          <ToggleChip
            active={filters.panoramic === true}
            onClick={() => setFilter("panoramic", filters.panoramic === true ? undefined : true)}
          >
            Панорама
          </ToggleChip>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="grid gap-2">
          <div className="text-xs font-medium text-fg">Вместимость от</div>
          <Input
            type="number"
            min={1}
            step={1}
            value={filters.capacityMin ?? ""}
            onChange={(e) => setFilter("capMin", e.target.value === "" ? undefined : Number(e.target.value))}
            placeholder="Напр. 4"
          />
        </div>
        <div className="grid gap-2">
          <div className="text-xs font-medium text-fg">Цена до</div>
          <Input
            type="number"
            min={0}
            step={1000}
            value={filters.priceMax ?? ""}
            onChange={(e) => setFilter("priceMax", e.target.value === "" ? undefined : Number(e.target.value))}
            placeholder="Напр. 600000"
          />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="grid gap-2">
          <div className="text-xs font-medium text-fg">Длина от (м)</div>
          <Input
            type="number"
            min={1.8}
            step={0.1}
            value={filters.lengthMin ?? ""}
            onChange={(e) => setFilter("lenMin", e.target.value === "" ? undefined : Number(e.target.value))}
            placeholder="Напр. 3.0"
          />
        </div>
        <div className="grid gap-2">
          <div className="text-xs font-medium text-fg">Длина до (м)</div>
          <Input
            type="number"
            min={1.8}
            step={0.1}
            value={filters.lengthMax ?? ""}
            onChange={(e) => setFilter("lenMax", e.target.value === "" ? undefined : Number(e.target.value))}
            placeholder="Напр. 4.5"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <div className="text-xs font-medium text-fg">Сортировка</div>
        <div className="flex flex-wrap gap-2">
          {[
            { key: "popular", label: "Популярные" },
            { key: "priceAsc", label: "Цена ↑" },
            { key: "priceDesc", label: "Цена ↓" },
            { key: "lengthAsc", label: "Длина ↑" },
          ].map((o) => (
            <ToggleChip
              key={o.key}
              active={filters.sort === (o.key as CatalogFilters["sort"])}
              onClick={() => setFilter("sort", o.key)}
            >
              {o.label}
            </ToggleChip>
          ))}
        </div>
      </div>

      {hasAny ? (
        <div className="flex flex-wrap gap-2">
          {filters.shapes.map((s) => (
            <Badge key={s} tone="accent" className="cursor-pointer" onClick={() => toggleShape(s)}>
              {SHAPES.find((x) => x.key === s)?.label ?? s}
            </Badge>
          ))}
        </div>
      ) : null}

      <Button
        variant="outline"
        onClick={() => {
          const el = document.getElementById("catalog-grid");
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
          onDone?.();
        }}
      >
        Смотреть модели
      </Button>
    </div>
  );
}
