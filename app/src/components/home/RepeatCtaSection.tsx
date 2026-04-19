import { ArrowRight, PhoneCall } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { LeadPayload, LeadType } from "@/stores/leads";

export default function RepeatCtaSection({
  onOpenLead,
}: {
  onOpenLead: (type: LeadType, options?: LeadPayload["options"], modelSlug?: string) => void;
}) {
  return (
    <section className="mx-auto w-full max-w-[1480px] px-4 md:px-6">
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-accent2/10" />
        <div className="relative grid gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="grid gap-2">
              <Badge tone="neutral" className="w-fit bg-bg/35">
                Быстрый шаг
              </Badge>
              <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
                Получите расчёт и варианты под ваш участок
              </div>
              <div className="max-w-3xl text-sm text-muted">
                Оставьте контакты — пришлём 2–3 модели, комплектацию и смету с доставкой/монтажом.
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => onOpenLead("price_calc")}
                className="inline-flex items-center justify-between gap-2"
              >
                Получить смету
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => onOpenLead("callback")}
                className="inline-flex items-center gap-2"
              >
                <PhoneCall className="h-4 w-4" />
                Заказать звонок
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
