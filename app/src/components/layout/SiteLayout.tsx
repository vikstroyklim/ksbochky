import { Outlet, NavLink, useLocation } from "react-router-dom";
import { Leaf, Phone, Factory, Truck, Sun, Moon, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";
import ScrollRestoration from "@/components/layout/ScrollRestoration";

const nav = [
  { to: "/", label: "Главная" },
  { to: "/catalog", label: "Каталог" },
  { to: "/production", label: "Производство" },
  { to: "/delivery", label: "Доставка" },
  { to: "/contacts", label: "Контакты" },
];

type NavLinksVariant = "header" | "mobile" | "footer";

function NavLinks({ onNavigate, variant = "header" }: { onNavigate?: () => void; variant?: NavLinksVariant }) {
  return (
    <>
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              variant === "header" &&
                cn(
                  "relative rounded-xl px-3 py-2 text-sm font-medium tracking-[-0.01em] transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent2/35",
                  "after:pointer-events-none after:absolute after:left-3 after:right-3 after:bottom-[5px] after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-accent/70 after:to-accent2/70 after:transition-opacity",
                  isActive
                    ? "bg-card/75 text-fg shadow-crisp after:opacity-100"
                    : "text-muted hover:bg-card/55 hover:text-fg after:opacity-0 hover:after:opacity-60",
                ),
              variant === "mobile" &&
                cn(
                  "relative flex items-center justify-between rounded-2xl border border-border/70 bg-card/55 px-4 py-3 text-[15px] font-medium shadow-crisp backdrop-blur transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent2/35",
                  "after:pointer-events-none after:absolute after:left-4 after:right-4 after:bottom-[8px] after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-accent/70 after:to-accent2/70 after:transition-opacity",
                  isActive
                    ? "border-accent/35 bg-gradient-to-r from-accent/12 to-accent2/12 text-fg after:opacity-100"
                    : "text-muted hover:bg-card/70 hover:text-fg after:opacity-0 hover:after:opacity-60",
                ),
              variant === "footer" &&
                cn(
                  "rounded-lg px-2 py-1 text-sm font-medium tracking-[-0.01em] transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent2/35",
                  isActive ? "text-fg" : "text-muted hover:text-fg hover:underline hover:underline-offset-4",
                ),
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );
}

export default function SiteLayout() {
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerTone = useMemo(() => {
    if (location.pathname === "/") {
      return scrolled ? "bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-black/25" : "bg-transparent";
    }
    return "bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/65";
  }, [location.pathname, scrolled]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <ScrollRestoration />
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-sm md:hidden"
          role="button"
          tabIndex={-1}
          onClick={() => setMobileOpen(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setMobileOpen(false);
          }}
          aria-label="Закрыть меню"
        />
      ) : null}
      <header className={cn("sticky top-0 z-40 border-b border-border/50 transition-colors", headerTone)}>
        <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between gap-3 px-4 py-3 md:px-6">
          <NavLink to="/" className="group flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card/70 shadow-crisp transition group-hover:translate-y-[-1px]">
              <Leaf className="h-5 w-5 text-accent" />
            </span>
            <div className="min-w-0">
              <div className="font-display text-[14px] font-semibold leading-none tracking-[-0.02em] md:text-[15px]">
                KS Group
              </div>
              <div className="text-xs text-muted">Бани‑бочки · собственное производство</div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 rounded-2xl border border-border/60 bg-card/40 p-1 shadow-crisp backdrop-blur md:flex">
            <NavLinks variant="header" />
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="tel:+78004444714"
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                "bg-accent text-accentFg hover:brightness-[1.05] active:translate-y-[1px]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40",
              )}
            >
              <Phone className="h-4 w-4" />
              8 (800) 444 47 14
            </a>
            <a
              href="#"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-fg shadow-crisp transition hover:bg-card"
              aria-label="Telegram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M21.8 4.2c.45-1.86-1.23-2.8-2.74-2.25L3.3 8.02c-1.9.76-1.88 1.84-.33 2.32l4.05 1.26 9.38-5.92c.44-.28.85-.13.51.15l-7.6 6.86-.3 4.55c.45 0 .65-.2.9-.44l1.95-1.86 4.05 2.99c.74.41 1.28.2 1.47-.7L21.8 4.2Z"
                  fill="currentColor"
                />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-fg shadow-crisp transition hover:bg-card"
              aria-label="MAX"
            >
              <span className="text-[11px] font-semibold tracking-[-0.02em]">MAX</span>
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-fg shadow-crisp transition hover:bg-card"
              aria-label="Переключить тему"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-fg shadow-crisp transition hover:bg-card"
              aria-label="Переключить тему"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card/70 text-fg shadow-crisp transition hover:bg-card"
              aria-label="Меню"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className={cn(
            "border-t border-border/50 md:hidden",
            "overflow-hidden transition-[max-height,opacity,transform] duration-300",
            mobileOpen ? "max-h-[520px] opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-2 pointer-events-none",
          )}
        >
          <div className="mx-auto grid w-full max-w-[1480px] gap-2 px-4 py-3">
            <div className="grid gap-2">
              <NavLinks onNavigate={() => setMobileOpen(false)} variant="mobile" />
            </div>
            <a
              href="tel:+78004444714"
              className={cn(
                "inline-flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                "bg-accent text-accentFg hover:brightness-[1.05] active:translate-y-[1px]",
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Позвонить
              </span>
              <span className="text-accentFg/80">8 (800) 444 47 14</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/55 px-4 py-3 text-sm font-medium shadow-crisp backdrop-blur transition-colors hover:bg-card/70"
                aria-label="Telegram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M21.8 4.2c.45-1.86-1.23-2.8-2.74-2.25L3.3 8.02c-1.9.76-1.88 1.84-.33 2.32l4.05 1.26 9.38-5.92c.44-.28.85-.13.51.15l-7.6 6.86-.3 4.55c.45 0 .65-.2.9-.44l1.95-1.86 4.05 2.99c.74.41 1.28.2 1.47-.7L21.8 4.2Z"
                    fill="currentColor"
                  />
                </svg>
                Telegram
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border/70 bg-card/55 px-4 py-3 text-sm font-medium shadow-crisp backdrop-blur transition-colors hover:bg-card/70"
                aria-label="MAX"
              >
                <span className="text-[11px] font-semibold tracking-[-0.02em]">MAX</span>
                MAX
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <NavLink
                to="/production"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-card/55 px-4 py-3 text-sm font-medium shadow-crisp backdrop-blur transition-colors hover:bg-card/70"
              >
                <Factory className="h-4 w-4 text-accent" />
                Цех
              </NavLink>
              <NavLink
                to="/delivery"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-card/55 px-4 py-3 text-sm font-medium shadow-crisp backdrop-blur transition-colors hover:bg-card/70"
              >
                <Truck className="h-4 w-4 text-accent" />
                Доставка
              </NavLink>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-[70vh]">
        <Outlet />
      </main>

      <footer className="border-t border-border/50">
        <div className="mx-auto grid w-full max-w-[1480px] gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
          <div className="grid gap-2">
            <div className="font-display text-[16px] font-semibold tracking-[-0.02em]">KS Group</div>
            <div className="text-sm text-muted">
              Бани‑бочки собственного производства. Договор, гарантия, доставка и монтаж.
            </div>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="font-medium text-fg">Навигация</div>
            <div className="flex flex-wrap gap-2">
              <NavLinks variant="footer" />
            </div>
          </div>
          <div className="grid gap-2 text-sm">
            <div className="font-medium text-fg">Связь</div>
            <div className="text-muted">Телефон: 8 (800) 444 47 14</div>
            <div className="text-muted">Email: info@example.ru</div>
            <div className="text-muted">Производство: Московская область</div>
          </div>
        </div>
        <div className="border-t border-border/50 py-4 text-center text-xs text-muted">
          © {new Date().getFullYear()} KS Group. Все права защищены.
        </div>
      </footer>
    </div>
  );
}
