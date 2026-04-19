import { Clock3, MapPinned, Phone } from "lucide-react";

type ExhibitionSpot = {
  city: string;
  addresses: string[];
  phone?: string;
  hours?: string;
  note?: string;
};

const EXHIBITIONS: ExhibitionSpot[] = [
  {
    city: "Сыктывкар",
    addresses: ["ул. Октябрьский проспект, 156", "ул. Куратова, 73/6"],
    phone: "+7 (821) 229-30-47",
    hours: "Будни 9:00–18:00",
  },
  {
    city: "Вологда",
    addresses: ["Строительный магазин «Аксон», ул. Окружное шоссе, 18"],
    phone: "+7 (931) 504-53-37",
    hours: "Будни 9:00–18:00",
  },
  {
    city: "Рыбинск",
    addresses: ["Строительный магазин «Аксон», ул. Суркова, 2"],
    phone: "+7 (900) 559-35-26",
    hours: "Будни 9:00–18:00",
  },
  {
    city: "Москва",
    addresses: ['65 км МКАД (внутренняя сторона), ТК «Синдика» (м. Строгино / Мякинино)'],
    phone: "+7 (900) 547-10-00",
    hours: "Будни 9:00–18:00",
  },
  {
    city: "Мытищи",
    addresses: ["Ярмарочная ул., 11, территория «Мытищинская Ярмарка», участок «ДБ‑10»"],
    phone: "+7 (960) 452-00-58",
  },
  {
    city: "Тула",
    addresses: ["Демидовская Плотина, 13А"],
    phone: "+7 (920) 765-50-50",
    hours: "Будни 9:00–18:00",
  },
];

const mapImageUrl = (city: string) => {
  const prompt = [
    "Minimalistic top-down city map illustration",
    `for ${city}, Russia`,
    "muted beige and charcoal palette",
    "thin road lines, blocks, subtle paper grain",
    "single red location pin marker centered",
    "modern web UI style, soft shadows",
    "no text, no labels, no logos",
    "high detail, vector look",
  ].join(", ");
  return `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=landscape_4_3`;
};

export default function ExhibitionsSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 md:px-6">
      <div className="grid gap-2">
        <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Выставочные площадки</div>
        <div className="max-w-3xl text-sm text-muted">
          Адреса площадок, где можно посмотреть бани вживую и получить консультацию.
        </div>
      </div>

      <div className="grid gap-3 rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
        <div className="grid gap-3 md:grid-cols-2">
          {EXHIBITIONS.map((ex) => (
            <div
              key={ex.city}
              className="grid gap-4 rounded-[18px] border border-border bg-bg/35 p-4 shadow-crisp md:grid-cols-[1fr_220px] md:items-stretch"
            >
              <div className="grid content-start gap-3">
                <div className="flex items-start gap-3">
                  <MapPinned className="mt-0.5 h-5 w-5 text-accent2" />
                  <div className="grid gap-0.5">
                    <div className="text-sm font-medium">{ex.city}</div>
                    {ex.hours ? (
                      <div className="inline-flex items-center gap-2 text-xs text-muted">
                        <Clock3 className="h-3.5 w-3.5" />
                        {ex.hours}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-1 pl-8 text-sm text-muted">
                  {ex.addresses.map((addr) => (
                    <div key={addr}>{addr}</div>
                  ))}
                </div>

                {ex.phone ? (
                  <a
                    href={`tel:${ex.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex w-fit items-center gap-2 pl-8 text-sm font-medium text-accent2 hover:underline hover:underline-offset-4"
                  >
                    <Phone className="h-4 w-4" />
                    {ex.phone}
                  </a>
                ) : null}

                {ex.note ? <div className="pl-8 text-sm text-muted">{ex.note}</div> : null}
              </div>

              <div className="relative overflow-hidden rounded-[16px] border border-border bg-bg/35 shadow-crisp">
                <img
                  src={mapImageUrl(ex.city)}
                  alt={`Карта: ${ex.city}`}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-[0.92]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.22)_100%)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
