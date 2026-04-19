import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { SlidersHorizontal, Sparkles } from "lucide-react";
import { MODELS } from "@/data/catalog";
import { useCatalogFilters } from "@/hooks/useCatalogFilters";
import FiltersPanel from "@/components/catalog/FiltersPanel";
import ModelCard from "@/components/catalog/ModelCard";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import LeadModal from "@/components/leads/LeadModal";

export default function Catalog() {
  const { filters, toggleShape, setFilter, reset, apply } = useCatalogFilters();
  const [leadOpen, setLeadOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => apply(MODELS), [apply]);

  return (
    <div className="mx-auto max-w-[1480px] px-4 py-10 md:px-6">
      <div className="grid gap-8">
        <div className="grid gap-4 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="grid gap-1">
              <div className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Каталог моделей</div>
              <div className="max-w-2xl text-sm text-muted">
                Подберите форму, размер и печь. Для каждой модели — расчёт комплектации и быстрый запрос сметы.
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NavLink to="/production">
                <Button variant="outline">Почему мы</Button>
              </NavLink>
              <Button onClick={() => setLeadOpen(true)}>
                <Sparkles className="h-4 w-4" />
                Смета за 15 минут
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-[360px_1fr] md:items-start">
          <div className="hidden md:block md:sticky md:top-[88px]">
            <FiltersPanel
              filters={filters}
              toggleShape={toggleShape}
              setFilter={setFilter}
              reset={reset}
              resultsCount={filtered.length}
            />
          </div>

          <div className="grid gap-4">
            <div id="catalog-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <ModelCard key={m.slug} model={m} />
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-[22px] border border-border bg-card/40 p-6 text-sm text-muted shadow-crisp">
                Ничего не найдено. Сбросьте фильтры или измените параметры.
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-0 right-0 z-30 px-4 md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-[22px] border border-border bg-bg/85 px-3 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-crisp backdrop-blur">
          <div className="min-w-0">
            <div className="text-xs text-muted">Найдено</div>
            <div className="font-display text-[16px] font-semibold tracking-[-0.02em]">{filtered.length} моделей</div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal className="h-4 w-4" />
              Фильтры
            </Button>
            <Button size="sm" onClick={() => setLeadOpen(true)}>
              Рассчитать
            </Button>
          </div>
        </div>
      </div>

      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Фильтры" className="max-w-[720px]">
        <FiltersPanel
          filters={filters}
          toggleShape={toggleShape}
          setFilter={setFilter}
          reset={reset}
          resultsCount={filtered.length}
          onDone={() => setFiltersOpen(false)}
        />
      </Modal>

      <LeadModal open={leadOpen} onClose={() => setLeadOpen(false)} type="price_calc" />
    </div>
  );
}
