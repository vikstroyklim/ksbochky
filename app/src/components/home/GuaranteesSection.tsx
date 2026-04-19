import { BadgeCheck, FileDown, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { LeadPayload, LeadType } from "@/stores/leads";
import { cn } from "@/lib/utils";

export default function GuaranteesSection({
  onOpenLead,
}: {
  onOpenLead: (type: LeadType, options?: LeadPayload["options"], modelSlug?: string) => void;
}) {
  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Гарантии и документы</div>
          <div className="max-w-3xl text-sm text-muted">
            Закрепляем условия в договоре и даём материалы по подготовке участка и уходу.
          </div>
        </div>
        <Badge tone="accent">Договор</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_1fr_0.9fr] md:items-stretch">
        {[
          {
            icon: <BadgeCheck className="h-5 w-5 text-accent2" />,
            title: "Договор",
            text: "Фиксируем комплектацию, сроки, доставку и монтаж. Без «сюрпризов» по дороге.",
          },
          {
            icon: <ShieldCheck className="h-5 w-5 text-accent" />,
            title: "Гарантия 24 месяца",
            text: "Ответственность прописана в договоре. Подскажем по эксплуатации и сервису.",
          },
          {
            icon: <FileDown className="h-5 w-5 text-accent2" />,
            title: "PDF‑материалы",
            text: "Каталог, чеклист подготовки участка и полезные рекомендации.",
          },
        ].map((c) => (
          <div key={c.title} className="grid gap-3 rounded-[26px] border border-border bg-card/30 p-6 shadow-crisp grain">
            <div className="flex items-start gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-bg/40 shadow-crisp">
                {c.icon}
              </div>
              <div className="grid gap-1">
                <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{c.title}</div>
                <div className="text-sm text-muted">{c.text}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-[26px] border border-border bg-card/30 p-6 shadow-crisp grain",
        )}
      >
        <div className="grid gap-1">
          <div className="font-medium">Нужно в один файл?</div>
          <div className="text-sm text-muted">Отправим PDF‑каталог и чеклист в мессенджер или на почту.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => onOpenLead("catalog_pdf")}>Получить PDF</Button>
          <NavLink to="/production">
            <Button variant="outline">Как мы производим</Button>
          </NavLink>
        </div>
      </div>
    </section>
  );
}
