import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { ShapeKey, StoveType, Model } from "@/data/catalog";

export type CatalogFilters = {
  shapes: ShapeKey[];
  stove?: StoveType;
  terrace?: boolean;
  panoramic?: boolean;
  capacityMin?: number;
  lengthMin?: number;
  lengthMax?: number;
  priceMin?: number;
  priceMax?: number;
  sort?: "popular" | "priceAsc" | "priceDesc" | "lengthAsc";
};

function parseNum(value: string | null) {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function parseBool(value: string | null) {
  if (!value) return undefined;
  if (value === "1") return true;
  if (value === "0") return false;
  return undefined;
}

export function useCatalogFilters() {
  const [sp, setSp] = useSearchParams();

  const filters = useMemo<CatalogFilters>(() => {
    const shapes = sp.getAll("shape") as ShapeKey[];
    const stove = (sp.get("stove") as StoveType | null) ?? undefined;
    const terrace = parseBool(sp.get("terrace"));
    const panoramic = parseBool(sp.get("panoramic"));

    const capacityMin = parseNum(sp.get("capMin"));
    const lengthMin = parseNum(sp.get("lenMin"));
    const lengthMax = parseNum(sp.get("lenMax"));
    const priceMin = parseNum(sp.get("priceMin"));
    const priceMax = parseNum(sp.get("priceMax"));
    const sort = (sp.get("sort") as CatalogFilters["sort"]) ?? "popular";

    return {
      shapes,
      stove,
      terrace,
      panoramic,
      capacityMin,
      lengthMin,
      lengthMax,
      priceMin,
      priceMax,
      sort,
    };
  }, [sp]);

  const setFilter = useCallback(
    (key: string, value: string | number | boolean | undefined) => {
      const next = new URLSearchParams(sp);
      if (value === undefined || value === "" || value === false) next.delete(key);
      else next.set(key, value === true ? "1" : String(value));
      setSp(next, { replace: true });
    },
    [sp, setSp],
  );

  const toggleShape = useCallback(
    (shape: ShapeKey) => {
      const next = new URLSearchParams(sp);
      const current = next.getAll("shape");
      const has = current.includes(shape);
      next.delete("shape");
      const updated = has ? current.filter((s) => s !== shape) : [...current, shape];
      updated.forEach((s) => next.append("shape", s));
      setSp(next, { replace: true });
    },
    [sp, setSp],
  );

  const reset = useCallback(() => {
    setSp(new URLSearchParams(), { replace: true });
  }, [setSp]);

  const apply = useCallback(
    (models: Model[]) => {
      let list = [...models];

      if (filters.shapes.length) list = list.filter((m) => filters.shapes.includes(m.shape));
      if (filters.stove) list = list.filter((m) => m.stove === filters.stove);
      if (filters.terrace !== undefined) list = list.filter((m) => m.terrace === filters.terrace);
      if (filters.panoramic !== undefined) list = list.filter((m) => m.panoramic === filters.panoramic);
      if (filters.capacityMin !== undefined) list = list.filter((m) => m.capacity >= filters.capacityMin!);
      if (filters.lengthMin !== undefined) list = list.filter((m) => m.lengthM >= filters.lengthMin!);
      if (filters.lengthMax !== undefined) list = list.filter((m) => m.lengthM <= filters.lengthMax!);
      if (filters.priceMin !== undefined) list = list.filter((m) => m.priceFrom >= filters.priceMin!);
      if (filters.priceMax !== undefined) list = list.filter((m) => m.priceFrom <= filters.priceMax!);

      switch (filters.sort) {
        case "priceAsc":
          list.sort((a, b) => a.priceFrom - b.priceFrom);
          break;
        case "priceDesc":
          list.sort((a, b) => b.priceFrom - a.priceFrom);
          break;
        case "lengthAsc":
          list.sort((a, b) => a.lengthM - b.lengthM);
          break;
        case "popular":
        default:
          list.sort((a, b) => {
            const aProject = a.badges.includes("Реализованный проект");
            const bProject = b.badges.includes("Реализованный проект");
            if (aProject !== bProject) return aProject ? -1 : 1;
            return b.badges.length - a.badges.length;
          });
          break;
      }

      return list;
    },
    [filters],
  );

  return { filters, setFilter, toggleShape, reset, apply };
}
