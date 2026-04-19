import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "accent2";

export default function Badge({
  children,
  tone = "neutral",
  className,
  ...props
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
} & React.HTMLAttributes<HTMLSpanElement>) {
  const tones: Record<Tone, string> = {
    neutral: "border-border/70 bg-card/70 text-fg",
    accent: "border-accent/30 bg-accent/15 text-fg",
    accent2: "border-accent2/30 bg-accent2/15 text-fg",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-[-0.01em]",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
