import { Mail, MapPin, Phone } from "lucide-react";
import { NavLink } from "react-router-dom";
import Button from "@/components/ui/Button";
import type { LeadType } from "@/stores/leads";

export default function ContactsSection({ onOpenLead }: { onOpenLead: (type: LeadType) => void }) {
  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="grid gap-2">
        <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Контакты</div>
        <div className="max-w-3xl text-sm text-muted">
          Напишите или позвоните — подскажем по модели, комплектации и подготовке участка.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_0.55fr] md:items-start">
        <div className="grid gap-3 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-3 md:grid-cols-2">
            <a
              href="tel:+78004444714"
              className="flex items-start gap-3 rounded-[18px] border border-border bg-bg/35 p-4 shadow-crisp"
            >
              <Phone className="mt-0.5 h-5 w-5 text-accent2" />
              <div className="grid gap-0.5">
                <div className="text-sm font-medium">8 (800) 444 47 14</div>
                <div className="text-xs text-muted">Звонок / WhatsApp / Telegram</div>
              </div>
            </a>
            <a
              href="mailto:info@example.ru"
              className="flex items-start gap-3 rounded-[18px] border border-border bg-bg/35 p-4 shadow-crisp"
            >
              <Mail className="mt-0.5 h-5 w-5 text-accent" />
              <div className="grid gap-0.5">
                <div className="text-sm font-medium">info@example.ru</div>
                <div className="text-xs text-muted">Письма и КП</div>
              </div>
            </a>
          </div>

          <div className="grid gap-3 rounded-[22px] border border-border bg-bg/35 p-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-accent2" />
              <div className="grid gap-0.5">
                <div className="text-sm font-medium">Производство</div>
                <div className="text-sm text-muted">Московская область (точный адрес по запросу)</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => onOpenLead("engineer_question")}>
                Вопрос инженеру
              </Button>
              <Button onClick={() => onOpenLead("callback")}>Заказать звонок</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-3 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">Страница контактов</div>
            <div className="text-sm text-muted">Все способы связи и быстрая заявка.</div>
          </div>
          <NavLink to="/contacts">
            <Button className="w-full">Открыть контакты</Button>
          </NavLink>
        </div>
      </div>
    </section>
  );
}
