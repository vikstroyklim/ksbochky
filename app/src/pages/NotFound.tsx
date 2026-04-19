import { NavLink } from "react-router-dom";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-5xl place-items-center px-4 py-20 md:px-6">
      <div className="grid max-w-xl gap-4 text-center">
        <div className="font-display text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Страница не найдена</div>
        <div className="text-muted">
          Возможно, ссылка устарела. Вернитесь на главную или откройте каталог моделей.
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <NavLink to="/">
            <Button>На главную</Button>
          </NavLink>
          <NavLink to="/catalog">
            <Button variant="outline">В каталог</Button>
          </NavLink>
        </div>
      </div>
    </div>
  );
}

