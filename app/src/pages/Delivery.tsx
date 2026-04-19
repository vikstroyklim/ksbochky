import { useState } from "react";
import { MapPinned, ShieldCheck, Truck, Wallet } from "lucide-react";
import Button from "@/components/ui/Button";
import LeadModal from "@/components/leads/LeadModal";
import { imageUrl } from "@/utils/image";

const IMAGE = imageUrl(
  "Фотореалистичная баня-бочка на участке, аккуратная доставка на прицепе, монтаж, дневной свет, премиум стиль, высокая детализация, 16:9",
  "landscape_16_9",
);

export default function Delivery() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1480px] px-4 py-10 md:px-6">
      <div className="page-stack">
        <div className="grid gap-5 overflow-hidden rounded-[28px] border border-border bg-card/30 shadow-crisp">
          <div className="relative aspect-[16/9] md:aspect-[21/9]">
            <img src={IMAGE} alt="Доставка и монтаж" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="grid gap-3 md:max-w-3xl">
                <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
                  Доставка и монтаж
                </div>
                <div className="text-sm text-white/80">
                  Подскажем по подготовке участка, привезём и установим баню‑бочку аккуратно и безопасно.
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button onClick={() => setOpen(true)}>Скачать чеклист</Button>
                  <Button
                    variant="outline"
                    className="border-white/25 bg-black/25 text-white hover:bg-black/35"
                    onClick={() => setOpen(true)}
                  >
                    Узнать стоимость доставки
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: <MapPinned className="h-5 w-5 text-accent" />,
              title: "Логистика",
              text: "Оцениваем подъездные пути и место установки. Подскажем оптимальный сценарий доставки.",
            },
            {
              icon: <Truck className="h-5 w-5 text-accent2" />,
              title: "Монтаж",
              text: "Выставляем по уровню, подключаем печь (по выбранному типу), проверяем тягу и вентиляцию.",
            },
            {
              icon: <ShieldCheck className="h-5 w-5 text-accent" />,
              title: "Гарантия",
              text: "Фиксируем условия в договоре. Даем рекомендации по уходу, чтобы баня служила долго.",
            },
          ].map((c) => (
            <div key={c.title} className="grid gap-2 rounded-[22px] border border-border bg-card/40 p-5 shadow-crisp grain">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-bg/40">
                {c.icon}
              </div>
              <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{c.title}</div>
              <div className="text-sm text-muted">{c.text}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Оплата</div>
            <div className="max-w-3xl text-sm text-muted">
              Стоимость зависит от модели, комплектации и расстояния доставки. Фиксируем условия в договоре.
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                icon: <Wallet className="h-5 w-5 text-accent2" />,
                title: "Безнал / перевод",
                text: "Удобно для физлиц и юрлиц. Предоставляем документы.",
              },
              {
                icon: <ShieldCheck className="h-5 w-5 text-accent" />,
                title: "Договор и гарантия",
                text: "Сроки, комплектация и гарантийные обязательства прописаны заранее.",
              },
            ].map((c) => (
              <div key={c.title} className="flex items-start gap-3 rounded-[18px] border border-border bg-bg/35 p-4">
                <div className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card/60">
                  {c.icon}
                </div>
                <div className="grid gap-0.5">
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-muted">{c.text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-border bg-bg/35 p-4">
            <div className="text-sm text-muted">
              Хотите точную стоимость с учётом доставки и установки? Оставьте контакты — отправим расчёт.
            </div>
            <Button onClick={() => setOpen(true)}>Получить расчёт</Button>
          </div>
        </div>
      </div>

      <LeadModal open={open} onClose={() => setOpen(false)} type="catalog_pdf" />
    </div>
  );
}
