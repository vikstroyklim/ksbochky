export type ShapeKey = "barrel" | "quadrooval" | "quadro" | "sail" | "vikings" | "frame";
export type StoveType = "wood" | "electric";

export const SHAPES: Array<{ key: ShapeKey; label: string }> = [
  { key: "barrel", label: "Бочка" },
  { key: "quadrooval", label: "Квадроовал" },
  { key: "quadro", label: "Квадро" },
  { key: "sail", label: "Парус" },
  { key: "vikings", label: "Викинги" },
  { key: "frame", label: "Каркас" },
];

export const SHAPE_THUMBNAILS = {
  barrel: "/images/catalog/barrel/barrel-4-21/01.webp",
  quadrooval: "/images/shapes/quadrooval.webp",
  quadro: "/images/shapes/quadro.webp",
  sail: "/images/shapes/sail.webp",
  vikings: "/images/catalog/vikings/vikings-6-24/01.webp",
  frame: "/images/shapes/frame.webp",
} satisfies Record<ShapeKey, string>;

export type Model = {
  slug: string;
  title: string;
  subtitle: string;
  shape: ShapeKey;
  lengthM: number;
  diameterM: number;
  capacity: number;
  stove: StoveType;
  terrace: boolean;
  panoramic: boolean;
  priceFrom: number;
  leadTimeDays: number;
  badges: string[];
  previewImage: string;
  gallery: string[];
};

export const HERO_IMAGE = "/images/projects/hero-bg.jpg";

const BASE_MARKUP = 1.15;
const price = (dealer: number) => Math.round(dealer * BASE_MARKUP);

function normalizeDims({ lengthM, diameterM }: { lengthM: number; diameterM: number }) {
  const length = lengthM > 0 ? lengthM : 6;
  const diameter = diameterM > 0 ? diameterM : 2.4;
  return { lengthM: length, diameterM: diameter };
}

function inferCapacity(lengthM: number) {
  if (lengthM <= 2.5) return 2;
  if (lengthM <= 3.5) return 4;
  if (lengthM <= 4.5) return 6;
  if (lengthM <= 5.5) return 7;
  return 8;
}

function inferLeadTimeDays(lengthM: number) {
  return Math.max(18, Math.round(14 + lengthM * 2.3));
}

function inferDealerPrice(shape: ShapeKey, lengthM: number, diameterM: number) {
  const effectiveDiameter = diameterM > 3 ? 2.4 : diameterM;

  const base = {
    barrel: 170000,
    quadro: 240000,
    sail: 260000,
    vikings: 280000,
    frame: 300000,
    quadrooval: 390000,
  } satisfies Record<ShapeKey, number>;

  const perMeter = {
    barrel: 36000,
    quadro: 32000,
    sail: 34000,
    vikings: 36000,
    frame: 38000,
    quadrooval: 42000,
  } satisfies Record<ShapeKey, number>;

  const diameterFactor = Math.round((effectiveDiameter - 2.1) * 90000);
  return base[shape] + Math.round(perMeter[shape] * lengthM) + Math.max(0, diameterFactor);
}

function badgeForShape(shape: ShapeKey) {
  if (shape === "barrel") return "Бочка";
  if (shape === "quadrooval") return "Квадроовал";
  if (shape === "quadro") return "Квадро";
  if (shape === "sail") return "Парус";
  if (shape === "vikings") return "Викинг";
  return "Каркас";
}

function makeGallery(shape: ShapeKey, slug: string, imagesCount: number) {
  return Array.from({ length: imagesCount }, (_, idx) => `/images/catalog/${shape}/${slug}/${String(idx + 1).padStart(2, "0")}.webp`);
}

const IMPORTED_CATALOG = [
  {
    slug: "quadrooval-6-4",
    title: "Квадро овал 6×4 - 5",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 2,
  },
  {
    slug: "quadrooval-5-3",
    title: "Квадро-овал 5×3",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 5.0,
    diameterM: 3.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-24",
    title: "Квадро-овал 6×2.4",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-3",
    title: "Квадро-овал 6×3",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 3.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-4-2",
    title: "Квадро-овал 6×4",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 4,
  },
  {
    slug: "quadrooval-6-4-3",
    title: "Квадро-овал 6×4 - 2",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-4-4",
    title: "Квадро-овал 6×4 - 3",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 2,
  },
  {
    slug: "quadrooval-6-4-5",
    title: "Квадро-овал 6×4 - 4",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 2,
  },
  {
    slug: "quadrooval-6-4-6",
    title: "Квадро-овал 6×4 - 6",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-4-7",
    title: "Квадро-овал 6×4 - 7",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 4,
  },
  {
    slug: "quadrooval-6-4-8",
    title: "Квадро-овал 6×4 - 8",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 2,
  },
  {
    slug: "quadrooval-6-4-9",
    title: "Квадро-овал 6×4 - 9",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 4.0,
    imagesCount: 2,
  },
  {
    slug: "quadrooval-6-5",
    title: "Квадро-овал 6×5",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 5.0,
    imagesCount: 5,
  },
  {
    slug: "quadrooval-6-6",
    title: "Квадро-овал 6×6",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 6.0,
    imagesCount: 11,
  },
  {
    slug: "quadrooval-6-6-2",
    title: "Квадро-овал 6×6 - 2",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 6.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-6-3",
    title: "Квадро-овал 6×6 - 3",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 6.0,
    imagesCount: 3,
  },
  {
    slug: "quadrooval-6-6-4",
    title: "Квадро-овал 6×6 - 4",
    subtitle: "Комплектация как на фото",
    shape: "quadrooval" as const,
    lengthM: 6.0,
    diameterM: 6.0,
    imagesCount: 2,
  },
  {
    slug: "barrel-2-21",
    title: "Бочка 2×2.1",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 2.0,
    diameterM: 2.1,
    imagesCount: 1,
  },
  {
    slug: "barrel-3-21",
    title: "Бочка 3×2.1",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 3.0,
    diameterM: 2.1,
    imagesCount: 1,
  },
  {
    slug: "barrel-3-22",
    title: "Бочка 3×2.2",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 3.0,
    diameterM: 2.2,
    imagesCount: 1,
  },
  {
    slug: "barrel-4-21",
    title: "Бочка 4×2.1",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 4.0,
    diameterM: 2.1,
    imagesCount: 1,
  },
  {
    slug: "barrel-4-22",
    title: "Бочка 4×2.2",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 4.0,
    diameterM: 2.2,
    imagesCount: 1,
  },
  {
    slug: "barrel-4-22-2",
    title: "Бочка 4×2.2 - 2",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 4.0,
    diameterM: 2.2,
    imagesCount: 1,
  },
  {
    slug: "barrel-4-22-3",
    title: "Бочка 4×2.2 - 3",
    subtitle: "Комплектация как на фото",
    shape: "barrel" as const,
    lengthM: 4.0,
    diameterM: 2.2,
    imagesCount: 1,
  },
  {
    slug: "vikings-5-24",
    title: "Викинг 5×2.4",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 5.0,
    diameterM: 2.4,
    imagesCount: 3,
  },
  {
    slug: "vikings-6-24",
    title: "Викинг 6×2.4",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "vikings-6-24-2",
    title: "Викинг 6×2.4 - 2",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "vikings-6-24-3",
    title: "Викинг 6×2.4 - 3",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "vikings-6-27",
    title: "Викинг 6×2.7",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 6.0,
    diameterM: 2.7,
    imagesCount: 2,
  },
  {
    slug: "vikings-6-3",
    title: "Викинг 6×3",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 6.0,
    diameterM: 3.0,
    imagesCount: 2,
  },
  {
    slug: "vikings-0-0",
    title: "Викинг Т-оборазный",
    subtitle: "Комплектация как на фото",
    shape: "vikings" as const,
    lengthM: 0.0,
    diameterM: 0.0,
    imagesCount: 4,
  },
  {
    slug: "frame-6-24",
    title: "Карканся баня 6×2.4 -2",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 3,
  },
  {
    slug: "frame-5-3",
    title: "Каркасная баня 5×3",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 5.0,
    diameterM: 3.0,
    imagesCount: 3,
  },
  {
    slug: "frame-6-22",
    title: "Каркасная баня 6×2.2",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 6.0,
    diameterM: 2.2,
    imagesCount: 1,
  },
  {
    slug: "frame-6-24-2",
    title: "Каркасная баня 6×2.4",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "frame-6-24-3",
    title: "Каркасная баня 6×2.4-3",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "frame-6-27",
    title: "Каркасная баня 6×2.7",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 6.0,
    diameterM: 2.7,
    imagesCount: 3,
  },
  {
    slug: "frame-7-3",
    title: "Каркасная баня 7×3",
    subtitle: "Комплектация как на фото",
    shape: "frame" as const,
    lengthM: 7.0,
    diameterM: 3.0,
    imagesCount: 4,
  },
  {
    slug: "quadro-4-24",
    title: "Квадро 4×2.4",
    subtitle: "Комплектация как на фото",
    shape: "quadro" as const,
    lengthM: 4.0,
    diameterM: 2.4,
    imagesCount: 3,
  },
  {
    slug: "quadro-6-24",
    title: "Квадро 6×2.4",
    subtitle: "Комплектация как на фото",
    shape: "quadro" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 4,
  },
  {
    slug: "quadro-6-25",
    title: "Квадро 6×2.5",
    subtitle: "Комплектация как на фото",
    shape: "quadro" as const,
    lengthM: 6.0,
    diameterM: 2.5,
    imagesCount: 1,
  },
  {
    slug: "sail-4-24",
    title: "Парус 4×2.4",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 4.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-24",
    title: "Парус 6×2.4",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-24-2",
    title: "Парус 6×2.4 - 2",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-24-3",
    title: "Парус 6×2.4 - 3",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-24-4",
    title: "Парус 6×2.4 - 4",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-24-5",
    title: "Парус 6×2.4 - 5",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 3,
  },
  {
    slug: "sail-6-24-6",
    title: "Парус 6×2.4 - 6",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.4,
    imagesCount: 2,
  },
  {
    slug: "sail-6-27",
    title: "Парус 6×2.7",
    subtitle: "Комплектация как на фото",
    shape: "sail" as const,
    lengthM: 6.0,
    diameterM: 2.7,
    imagesCount: 2,
  },
] as const;

export const MODELS: Model[] = IMPORTED_CATALOG.map((m) => {
  const dims = normalizeDims(m);
  const gallery = makeGallery(m.shape, m.slug, m.imagesCount);
  return {
    slug: m.slug,
    title: m.title,
    subtitle: m.subtitle,
    shape: m.shape,
    lengthM: dims.lengthM,
    diameterM: dims.diameterM,
    capacity: inferCapacity(dims.lengthM),
    stove: "wood",
    terrace: false,
    panoramic: false,
    priceFrom: price(inferDealerPrice(m.shape, dims.lengthM, dims.diameterM)),
    leadTimeDays: inferLeadTimeDays(dims.lengthM),
    badges: [badgeForShape(m.shape)],
    previewImage: gallery[0],
    gallery,
  } satisfies Model;
});

export function getShapeLabel(key: ShapeKey) {
  return SHAPES.find((s) => s.key === key)?.label ?? key;
}
