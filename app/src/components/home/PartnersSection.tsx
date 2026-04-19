import Badge from "@/components/ui/Badge";

type Partner = {
  name: string;
  note?: string;
};

const PARTNERS: Partner[] = [
  { name: "Дилерская сеть" },
  { name: "Логистика", note: "доставка по РФ" },
  { name: "Печки и комплектующие" },
  { name: "Строительные бригады", note: "монтаж" },
  { name: "Ландшафт и благоустройство" },
  { name: "Торговые площадки" },
];

export default function PartnersSection() {
  return (
    <section className="mx-auto grid w-full max-w-[1180px] gap-6 px-4 md:px-6">
      <div className="grid gap-2">
        <div className="font-display text-2xl font-semibold tracking-[-0.03em] md:text-3xl">Партнёры</div>
        <div className="max-w-3xl text-sm text-muted">
          Работаем с поставщиками и подрядчиками, которые помогают держать качество и сроки.
        </div>
      </div>

      <div className="mx-auto w-full max-w-[980px] rounded-[28px] border border-border bg-card/30 p-6 shadow-crisp grain md:p-8">
        <div className="flex flex-wrap justify-center gap-2">
          {PARTNERS.map((p) => (
            <Badge key={p.name} tone="neutral" className="bg-bg/35">
              {p.note ? `${p.name} · ${p.note}` : p.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
