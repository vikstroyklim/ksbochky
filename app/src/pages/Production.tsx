import { NavLink } from "react-router-dom";
import { CheckCircle2, ClipboardCheck, Factory, ShieldCheck, Sparkles, TreePine } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { imageUrl } from "@/utils/image";

const IMAGE = imageUrl(
  "Фотореалистичный столярный цех, изготовление бани-бочки, дерево, инструменты, аккуратный порядок, тёплый свет, премиум ремесло, высокая детализация, 16:9",
  "landscape_16_9",
);

const STEPS = [
  {
    title: "Материалы",
    text: "Отбираем древесину, сушим и готовим к сборке. Геометрию проверяем до миллиметра.",
    icon: <TreePine className="h-5 w-5 text-accent" />,
  },
  {
    title: "Сборка и стяжка",
    text: "Собираем корпус, усиливаем узлы, стягиваем обручами, ставим двери и вентиляцию.",
    icon: <Factory className="h-5 w-5 text-accent2" />,
  },
  {
    title: "Контроль качества",
    text: "Проверяем плотность прилегания, герметичность, фурнитуру и работу печи.",
    icon: <ClipboardCheck className="h-5 w-5 text-accent" />,
  },
  {
    title: "Гарантия",
    text: "Оформляем договор, комплектуем инструкцию по уходу и гарантийный талон.",
    icon: <ShieldCheck className="h-5 w-5 text-accent2" />,
  },
];

export default function Production() {
  return (
    <div className="mx-auto max-w-[1480px] px-4 py-10 md:px-6">
      <div className="page-stack">
        <div className="grid gap-5 overflow-hidden rounded-[28px] border border-border bg-card/30 shadow-crisp">
          <div className="relative aspect-[16/9] md:aspect-[21/9]">
            <img src={IMAGE} alt="Производство" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="grid max-w-3xl gap-2">
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="accent" className="border-white/15 bg-black/35 text-white">
                      Собственное производство
                    </Badge>
                    <Badge tone="accent2" className="border-white/15 bg-black/35 text-white">
                      Контроль качества
                    </Badge>
                  </div>
                  <div className="font-display text-3xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
                    Мы делаем бани‑бочки сами — под ответственность, а не «по картинке»
                  </div>
                  <div className="text-sm text-white/80">
                    Цех, материалы, люди и стандарты — всё открыто. Вы понимаете, за что платите.
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <NavLink to="/catalog">
                    <Button>В каталог</Button>
                  </NavLink>
                  <NavLink to="/contacts">
                    <Button variant="outline" className="border-white/25 bg-black/25 text-white hover:bg-black/35">
                      Связаться
                    </Button>
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.title} className="grid gap-2 rounded-[22px] border border-border bg-card/40 p-5 shadow-crisp grain">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-bg/40">
                {s.icon}
              </div>
              <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{s.title}</div>
              <div className="text-sm text-muted">{s.text}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
          <div className="grid gap-2">
            <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              Что даёт собственное производство
            </div>
            <div className="max-w-3xl text-sm text-muted">
              Мы контролируем сроки, качество, комплектацию и упаковку. Это не просто «слоган», а предсказуемый результат.
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              "Честная комплектация без подмены материалов",
              "Стабильная геометрия и плотная стяжка корпуса",
              "Упаковка под перевозку — меньше рисков при доставке",
              "Поддержка после установки: уход, вопросы, сервис",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3 rounded-[18px] border border-border bg-bg/35 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-accent" />
                <div className="text-sm text-muted">{t}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-border bg-bg/35 p-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-card/60">
                <Sparkles className="h-5 w-5 text-accent2" />
              </div>
              <div className="grid">
                <div className="font-medium">Хотите увидеть варианты под ваш участок?</div>
                <div className="text-sm text-muted">Подбор + смета за 15 минут.</div>
              </div>
            </div>
            <NavLink to="/catalog">
              <Button>Подобрать модель</Button>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
