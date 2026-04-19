import { PhoneCall } from "lucide-react";
import { NavLink } from "react-router-dom";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { imageUrl } from "@/utils/image";

type Member = {
  name: string;
  role: string;
  text: string;
  image: string;
};

const TEAM: Member[] = [
  {
    name: "Андрей",
    role: "Руководитель производства",
    text: "Следит за материалами, геометрией и сроками — чтобы результат совпадал с договором.",
    image: imageUrl(
      "Фотореалистичный портрет мужчины 35-45 лет, руководитель производства, рабочий цех на фоне, спокойная уверенная улыбка, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Екатерина",
    role: "Менеджер проектов",
    text: "Поможет выбрать модель и комплектацию, соберёт смету и проведёт по всем этапам.",
    image: imageUrl(
      "Фотореалистичный портрет женщины 28-40 лет, менеджер проектов, современный офис на фоне, профессиональный вид, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Илья",
    role: "Инженер‑конструктор",
    text: "Отвечает на вопросы по печи, вентиляции и подготовке основания — чтобы всё встало с первого раза.",
    image: imageUrl(
      "Фотореалистичный портрет мужчины 28-40 лет, инженер-конструктор, чертежи и инструменты на фоне, профессиональный вид, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Сергей",
    role: "Монтаж и установка",
    text: "Подскажет по основанию и подключению, организует аккуратную установку на участке.",
    image: imageUrl(
      "Фотореалистичный портрет мужчины 30-45 лет, мастер по монтажу, частный дом и участок на фоне, рабочая куртка, доброжелательный уверенный взгляд, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Ольга",
    role: "Логистика",
    text: "Согласует дату доставки, маршрут и разгрузку — чтобы всё приехало вовремя и без сюрпризов.",
    image: imageUrl(
      "Фотореалистичный портрет женщины 30-45 лет, логист, рабочее место с картой и ноутбуком на фоне, деловой стиль, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Дмитрий",
    role: "Контроль качества",
    text: "Проверяет сборку, узлы и фурнитуру перед отгрузкой — по чек‑листу и стандартам.",
    image: imageUrl(
      "Фотореалистичный портрет мужчины 30-50 лет, специалист по контролю качества, производство и чек-лист на фоне, спокойный профессиональный вид, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Мария",
    role: "Снабжение",
    text: "Следит за наличием материалов и комплектующих, чтобы производство не останавливалось.",
    image: imageUrl(
      "Фотореалистичный портрет женщины 28-45 лет, специалист по снабжению, склад и стеллажи на фоне, рабочая форма, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Павел",
    role: "Сервис и гарантия",
    text: "Поможет после установки: инструкции, рекомендации по уходу и гарантийные обращения.",
    image: imageUrl(
      "Фотореалистичный портрет мужчины 28-45 лет, сервисный инженер, инструментальный кейс на фоне, вежливый уверенный вид, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
  {
    name: "Наталья",
    role: "Документы и оплата",
    text: "Оформит договор, счета и закрывающие документы — всё прозрачно и без лишней бюрократии.",
    image: imageUrl(
      "Фотореалистичный портрет женщины 30-50 лет, офис-менеджер по документам, аккуратный офис на фоне, деловой стиль, естественный свет, высокая детализация, квадрат",
      "square",
    ),
  },
];

export default function TeamSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Команда</div>
          <div className="max-w-3xl text-sm text-muted">Люди, которые отвечают за качество, сроки и вашу смету.</div>
        </div>
        <Badge tone="neutral" className="bg-bg/35">
          На связи
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((m) => (
          <div key={m.name} className="flex gap-4 overflow-hidden rounded-[22px] border border-border bg-card/30 p-5 shadow-crisp grain">
            <img
              src={m.image}
              alt={m.name}
              className="h-[72px] w-[72px] flex-none rounded-[18px] object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="grid min-w-0 gap-1">
              <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{m.name}</div>
              <div className="text-sm text-muted">{m.role}</div>
              <div className="text-xs leading-snug text-muted">{m.text}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[26px] border border-border bg-card/30 p-6 shadow-crisp grain">
        <div className="grid gap-1">
          <div className="font-medium">Хотите обсудить участок и установку?</div>
          <div className="text-sm text-muted">Подскажем по основанию, печи и доставке.</div>
        </div>
        <NavLink to="/contacts">
          <Button variant="outline" className="inline-flex items-center gap-2">
            <PhoneCall className="h-4 w-4" />
            Связаться
          </Button>
        </NavLink>
      </div>
    </section>
  );
}
