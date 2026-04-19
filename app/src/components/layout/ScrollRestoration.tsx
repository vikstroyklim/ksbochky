import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export default function ScrollRestoration() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    const onScroll = () => {
      positions.current.set(location.key, window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.key]);

  useLayoutEffect(() => {
    if (navigationType === "POP") {
      const y = positions.current.get(location.key);
      if (typeof y === "number") {
        window.scrollTo(0, y);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.key, navigationType]);

  return null;
}
