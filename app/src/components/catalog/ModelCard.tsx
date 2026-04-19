import { NavLink } from "react-router-dom";
import { ArrowRight, Flame, PlugZap, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import type { Model } from "@/data/catalog";
import { formatRub } from "@/utils/format";

export default function ModelCard({
  model,
  className,
}: {
  model: Model;
  className?: string;
}) {
  return (
    <NavLink
      to={`/catalog/${model.slug}`}
      className={cn(
        "group grid overflow-hidden rounded-[22px] border border-border bg-card/50 shadow-crisp transition",
        "hover:translate-y-[-2px] hover:bg-card/70",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={model.previewImage}
          alt={model.title}
          className="h-full w-full scale-[1.02] object-cover transition duration-500 group-hover:scale-[1.08]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {model.badges.slice(0, 2).map((b) => (
            <Badge key={b} tone="accent" className="border-white/15 bg-black/35 text-white">
              {b}
            </Badge>
          ))}
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="font-display text-[18px] font-semibold tracking-[-0.02em] text-white">{model.title}</div>
          <div className="text-sm text-white/80">{model.subtitle}</div>
        </div>
      </div>

      <div className="grid gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg/40 px-2 py-1">
            <Users className="h-3.5 w-3.5 text-accent" />
            {model.capacity} чел.
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg/40 px-2 py-1">
            {model.stove === "wood" ? <Flame className="h-3.5 w-3.5 text-accent2" /> : <PlugZap className="h-3.5 w-3.5 text-accent2" />}
            {model.stove === "wood" ? "Дровяная" : "Электро"}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-bg/40 px-2 py-1">
            {model.lengthM.toFixed(1)} м
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="grid gap-1">
            <div className="text-xs text-muted">Цена от</div>
            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{formatRub(model.priceFrom)}</div>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-medium text-fg">
            Подробнее
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-[2px]" />
          </div>
        </div>
      </div>
    </NavLink>
  );
}

