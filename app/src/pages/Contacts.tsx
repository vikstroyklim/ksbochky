import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import LeadModal from "@/components/leads/LeadModal";

export default function Contacts() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1480px] px-4 py-10 md:px-6">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div className="grid gap-5 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">Контакты</div>
            <div className="max-w-2xl text-sm text-muted">
              Спросите про модель, печь, фундамент, доставку — ответим по делу и без «продажного давления».
            </div>
          </div>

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
                <div className="text-xs text-muted">Письма и коммерческие предложения</div>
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
              <Button variant="outline" onClick={() => setOpen(true)}>
                <MessageCircle className="h-4 w-4" />
                Написать
              </Button>
              <Button onClick={() => setOpen(true)}>
                <Phone className="h-4 w-4" />
                Заказать звонок
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="font-display text-[20px] font-semibold tracking-[-0.02em]">Быстрая заявка</div>
            <div className="text-sm text-muted">Оставьте номер — перезвоним и сориентируем по цене и срокам.</div>
          </div>

          <form
            className="grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
          >
            <Input placeholder="Имя (необязательно)" />
            <Input placeholder="Телефон" inputMode="tel" />
            <Button type="submit">
              <Send className="h-4 w-4" />
              Отправить
            </Button>
            <div className="text-xs text-muted">
              Заявка откроет форму, чтобы корректно сохранить ваши данные (без логирования).
            </div>
          </form>
        </div>
      </div>

      <LeadModal open={open} onClose={() => setOpen(false)} type="callback" />
    </div>
  );
}
