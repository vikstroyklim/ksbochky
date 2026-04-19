import { useMemo, useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useLeadsStore, type LeadPayload, type LeadType } from "@/stores/leads";
import { cn } from "@/lib/utils";

type Preset = {
  title: string;
  subtitle: string;
  submitLabel: string;
  showMessage?: boolean;
};

const PRESETS: Record<LeadType, Preset> = {
  quiz: {
    title: "Подбор за 60 секунд",
    subtitle: "Оставьте контакты — пришлём 2–3 подходящих варианта и расчёт. Закрепим скидку и подарки до 50 000 ₽.",
    submitLabel: "Получить подбор и бонусы",
    showMessage: false,
  },
  catalog_pdf: {
    title: "PDF‑каталог и чеклист",
    subtitle: "Отправим материалы в мессенджер или на почту. Без спама.",
    submitLabel: "Получить PDF",
    showMessage: false,
  },
  price_calc: {
    title: "Смета за 15 минут",
    subtitle: "Уточним детали и пришлём финальную стоимость с доставкой/монтажом.",
    submitLabel: "Получить смету",
    showMessage: true,
  },
  callback: {
    title: "Перезвоните мне",
    subtitle: "Свяжемся и ответим на вопросы по моделям и срокам.",
    submitLabel: "Жду звонка",
    showMessage: true,
  },
  engineer_question: {
    title: "Вопрос инженеру",
    subtitle: "Опишите задачу — подскажем по печи, фундаменту и комплектации.",
    submitLabel: "Задать вопрос",
    showMessage: true,
  },
};

function sanitizePhone(input: string) {
  return input.replace(/[^\d+]/g, "");
}

export default function LeadForm({
  type,
  onSuccess,
  modelSlug,
  options,
  className,
}: {
  type: LeadType;
  onSuccess?: () => void;
  modelSlug?: string;
  options?: LeadPayload["options"];
  className?: string;
}) {
  const preset = PRESETS[type];
  const saveLead = useLeadsStore((s) => s.saveLead);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const phoneClean = useMemo(() => sanitizePhone(phone), [phone]);

  const phoneOk = phoneClean.replace(/\D/g, "").length >= 10;
  const emailOk = email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const canSubmit = phoneOk && emailOk;

  return (
    <div className={cn("grid gap-4", className)}>
      <div className="grid gap-1">
        <div className="font-display text-[20px] font-semibold tracking-[-0.02em]">{preset.title}</div>
        <div className="text-sm text-muted">{preset.subtitle}</div>
      </div>

      {done ? (
        <div className="grid gap-3 rounded-[18px] border border-border bg-card/60 p-4 shadow-crisp">
          <div className="font-medium">Готово. Спасибо!</div>
          <div className="text-sm text-muted">Мы свяжемся с вами в ближайшее время.</div>
          <Button variant="outline" onClick={onSuccess}>
            Закрыть
          </Button>
        </div>
      ) : (
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!canSubmit) return;
            saveLead({
              type,
              name: name.trim() || undefined,
              phone: phoneClean,
              email: email.trim() || undefined,
              message: message.trim() || undefined,
              modelSlug,
              options,
              createdAtISO: new Date().toISOString(),
            });
            setDone(true);
          }}
        >
          <div className="grid gap-2 md:grid-cols-2">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя (необязательно)" />
            <div className="grid gap-1">
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Телефон *"
                inputMode="tel"
              />
              {!phoneOk ? <div className="text-xs text-muted">Введите номер (минимум 10 цифр)</div> : null}
            </div>
          </div>
          <div className="grid gap-1">
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (необязательно)" />
            {!emailOk ? <div className="text-xs text-muted">Проверьте email</div> : null}
          </div>

          {preset.showMessage ? (
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Комментарий (необязательно)"
              className={cn(
                "min-h-[96px] w-full resize-y rounded-xl border border-border bg-card/70 px-3 py-3 text-[15px] text-fg shadow-crisp",
                "placeholder:text-muted/70",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
              )}
            />
          ) : null}

          <div className="grid gap-2 md:grid-cols-[1fr_auto] md:items-center">
            <div className="text-xs text-muted">
              Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
            </div>
            <Button type="submit" disabled={!canSubmit} className="w-full md:w-auto">
              {preset.submitLabel}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
