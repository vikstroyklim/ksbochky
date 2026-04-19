import { Star } from "lucide-react";
import { useState } from "react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { REVIEWS } from "@/data/reviews";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={cn("h-4 w-4", idx < rating ? "fill-accent2 text-accent2" : "text-border")}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visibleReviews = REVIEWS.slice(0, visibleCount);
  const remaining = Math.max(0, REVIEWS.length - visibleCount);

  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Отзывы</div>
          <div className="max-w-3xl text-sm text-muted">
            350+ коротких отзывов о производстве, доставке и качестве сборки.
          </div>
        </div>
        <Badge tone="accent">Реальные установки</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="grid gap-3 rounded-[22px] border border-border bg-card/30 p-5 shadow-crisp grain"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="grid gap-1">
                <div className="font-display text-[18px] font-semibold tracking-[-0.02em]">{review.name}</div>
                <div className="text-xs text-muted">{review.city}</div>
              </div>
              <Stars rating={review.rating} />
            </div>
            <div className="text-sm text-muted">{review.text}</div>
          </div>
        ))}
      </div>

      {remaining > 0 ? (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => setVisibleCount((value) => Math.min(value + PAGE_SIZE, REVIEWS.length))}
          >
            Показать ещё ({remaining})
          </Button>
        </div>
      ) : null}
    </section>
  );
}
