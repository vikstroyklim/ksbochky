import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Gift, Sparkles } from "lucide-react";
import { SHAPES, SHAPE_THUMBNAILS, type ShapeKey } from "@/data/catalog";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type QuizResult = {
  shape?: ShapeKey;
  capacity?: number;
  lengthM?: number;
  stove?: "wood" | "electric";
};

function StepCard({
  active,
  onClick,
  label,
  imageSrc,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  imageSrc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative w-full overflow-hidden rounded-[18px] border text-left shadow-crisp transition",
        "min-h-[134px] sm:min-h-[150px]",
        active ? "border-accent/55" : "border-border hover:border-border/80",
      )}
    >
      <img
        src={imageSrc}
        alt={label}
        loading="lazy"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]",
          active ? "scale-[1.02]" : "",
        )}
      />
      <span
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/0",
          active ? "from-black/65 via-black/35" : "",
        )}
      />
      <span className="relative z-10 flex h-full items-end px-4 py-3">
        <span className="text-sm font-semibold tracking-[-0.01em] text-white">{label}</span>
      </span>
    </button>
  );
}

function StepChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium tracking-[-0.01em] transition",
        active ? "border-accent/45 bg-accent/15 text-fg" : "border-border bg-card/40 text-muted hover:bg-card/70",
      )}
    >
      {children}
    </button>
  );
}

export default function QuizSection({
  onFinish,
}: {
  onFinish: (options: Record<string, string | number | boolean>) => void;
}) {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<QuizResult>({});

  const progress = useMemo(() => Math.round(((step + 1) / 4) * 100), [step]);

  const canNext =
    (step === 0 && !!result.shape) ||
    (step === 1 && !!result.lengthM) ||
    (step === 2 && !!result.capacity) ||
    (step === 3 && !!result.stove);

  return (
    <section className="mx-auto grid w-full max-w-[1180px] gap-6 px-4 py-2 md:px-6 md:py-4">
      <div className="grid w-full gap-6 overflow-hidden rounded-[28px] border border-border bg-card/30 p-7 shadow-crisp grain md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <Sparkles className="h-4 w-4 text-accent2" />
              Квиз‑подбор
            </div>
            <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              Подберите баню‑бочку за 60 секунд
            </div>
            <div className="max-w-3xl text-sm text-muted">
              Ответьте на 4 вопроса — подберём 2–3 модели и пришлём расчёт с доставкой/монтажом.
            </div>
            <div className="shine-badge inline-flex w-fit items-center gap-2 rounded-full border border-border bg-bg/35 px-3 py-1 text-xs font-medium text-fg">
              <Gift className="h-4 w-4 text-accent" />
              Скидка + подарки до 50 000 ₽ за прохождение квиза
            </div>
          </div>

          <div className="grid gap-1 rounded-[18px] border border-border bg-bg/35 px-4 py-3">
            <div className="text-xs text-muted">Готовность</div>
            <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{progress}%</div>
          </div>
        </div>

        <div className="flex min-h-[400px] flex-col gap-6 rounded-[22px] border border-border bg-bg/35 p-6 md:min-h-[480px] md:p-7">
          <div className="grid flex-1 gap-4">
            {step === 0 ? (
              <div className="grid gap-3">
                <div className="text-sm font-medium">1) Какую форму рассматриваете?</div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {SHAPES.map((s) => (
                    <StepCard
                      key={s.key}
                      active={result.shape === s.key}
                      onClick={() => setResult((r) => ({ ...r, shape: s.key }))}
                      label={s.label}
                      imageSrc={SHAPE_THUMBNAILS[s.key]}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {step === 1 ? (
              <div className="grid gap-3">
                <div className="text-sm font-medium">2) Какая длина нужна?</div>
                <div className="flex flex-wrap gap-2">
                  {[2.2, 3.0, 4.0, 4.8].map((v) => (
                    <StepChip
                      key={v}
                      active={result.lengthM === v}
                      onClick={() => setResult((r) => ({ ...r, lengthM: v }))}
                    >
                      {v.toFixed(1)} м
                    </StepChip>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="grid gap-3">
                <div className="text-sm font-medium">3) На сколько человек?</div>
                <div className="flex flex-wrap gap-2">
                  {[2, 4, 6, 8].map((v) => (
                    <StepChip
                      key={v}
                      active={result.capacity === v}
                      onClick={() => setResult((r) => ({ ...r, capacity: v }))}
                    >
                      {v} чел.
                    </StepChip>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-3">
                <div className="text-sm font-medium">4) Какая печь удобнее?</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: "wood" as const, label: "Дровяная" },
                    { key: "electric" as const, label: "Электрическая" },
                  ].map((v) => (
                    <StepChip
                      key={v.key}
                      active={result.stove === v.key}
                      onClick={() => setResult((r) => ({ ...r, stove: v.key }))}
                    >
                      {v.label}
                    </StepChip>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              Подбор не обязывает к покупке
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
              >
                Назад
              </Button>
              {step < 3 ? (
                <Button onClick={() => setStep((s) => Math.min(3, s + 1))} disabled={!canNext}>
                  Далее
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    const opts: Record<string, string | number | boolean> = {};
                    if (result.shape) opts.shape = result.shape;
                    if (result.lengthM) opts.lengthM = result.lengthM;
                    if (result.capacity) opts.capacity = result.capacity;
                    if (result.stove) opts.stove = result.stove;
                    onFinish(opts);
                  }}
                  disabled={!canNext}
                >
                  Получить подбор и бонусы
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
