import { ArrowRight, FileDown, Sparkles, Timer, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LeadType } from "@/stores/leads";

type Magnet = {
  type: LeadType;
  title: string;
  text: string;
  icon: React.ReactNode;
  tone: "accent" | "accent2";
};

const MAGNETS: Magnet[] = [
  {
    type: "quiz",
    title: "Подбор за 60 секунд",
    text: "Выберите форму/размер — мы пришлём 2–3 варианта под ваш участок.",
    icon: <Wand2 className="h-5 w-5" />,
    tone: "accent",
  },
  {
    type: "catalog_pdf",
    title: "PDF‑каталог + чеклист",
    text: "Цены, комплектации и подготовка участка — одним файлом.",
    icon: <FileDown className="h-5 w-5" />,
    tone: "accent2",
  },
  {
    type: "price_calc",
    title: "Смета за 15 минут",
    text: "Уточним детали и посчитаем итог с доставкой и монтажом.",
    icon: <Sparkles className="h-5 w-5" />,
    tone: "accent",
  },
  {
    type: "callback",
    title: "Перезвоним и ответим",
    text: "Без «продажного давления». Только по делу.",
    icon: <Timer className="h-5 w-5" />,
    tone: "accent2",
  },
];

export default function LeadMagnets({ onOpen }: { onOpen: (type: LeadType) => void }) {
  return (
    <div className="grid gap-3">
      {MAGNETS.map((m) => (
        <button
          key={m.title}
          type="button"
          onClick={() => onOpen(m.type)}
          className={cn(
            "group grid gap-1 rounded-[18px] border px-4 py-4 text-left transition",
            "border-white/8 bg-black/20 hover:border-white/12 hover:bg-black/30",
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="grid gap-0.5">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-2xl border",
                    m.tone === "accent"
                      ? "border-accent/35 bg-accent/15 text-white"
                      : "border-accent2/35 bg-accent2/15 text-white",
                  )}
                >
                  {m.icon}
                </span>
                <div className="font-medium text-white">{m.title}</div>
              </div>
              <div className="text-sm text-white/70">{m.text}</div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 text-white/60 transition group-hover:translate-x-[2px]" />
          </div>
        </button>
      ))}
    </div>
  );
}
