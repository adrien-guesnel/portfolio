import { THEME_COLORS } from "../lib/constants";

type PlausibleOptions = { props?: Record<string, string>; callback?: () => void };

declare global {
  interface Window {
    plausible?: (event: string, options?: PlausibleOptions) => void;
  }
}

const NAVIGATION_FALLBACK_MS = 300;

const root = document.documentElement;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const prefersDark = matchMedia("(prefers-color-scheme: dark)");

function initTheme() {
  const toggle = document.querySelector<HTMLButtonElement>("#theme");
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : prefersDark.matches);
  const render = () => toggle?.setAttribute("aria-pressed", String(isDark()));

  toggle?.addEventListener("click", () => {
    const theme = isDark() ? "light" : "dark";
    root.dataset.theme = theme;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute("content", THEME_COLORS[theme]);
    }
    try {
      localStorage.setItem("data-theme", theme);
    } catch {
      // Storage can be blocked (private mode, cookie settings): the choice then lasts for the visit.
    }
    render();
    window.plausible?.("Theme Toggled", { props: { theme } });
  });
  prefersDark.addEventListener("change", render);
  render();
}

function initMenu() {
  const menu = document.querySelector<HTMLDetailsElement>("#menu");
  if (!menu) {
    return;
  }
  menu.addEventListener("click", (event) => {
    if ((event.target as Element).closest("a")) {
      menu.open = false;
    }
  });
  menu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget as Node)) {
      menu.open = false;
    }
  });
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target as Node)) {
      menu.open = false;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

function initTabs() {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>("[role=tab]")];

  const select = (index: number) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
      panel?.toggleAttribute("data-active", active);
      panel?.classList.toggle("enter", active);
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const target = {
        ArrowDown: i + 1,
        ArrowRight: i + 1,
        ArrowUp: i - 1,
        ArrowLeft: i - 1,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (target === undefined) {
        return;
      }
      event.preventDefault();
      const next = (target + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
}

function initWindowTilt() {
  const frame = document.querySelector<HTMLElement>("#window");
  const scene = frame?.parentElement;
  if (!frame || !scene) {
    return;
  }
  const update = () => {
    if (reducedMotion.matches) {
      frame.style.removeProperty("--progress");
      return;
    }
    const raw = (innerHeight - scene.getBoundingClientRect().top) / (innerHeight * 0.65);
    const progress = Math.min(1, Math.max(0, raw));
    frame.style.setProperty("--progress", String(progress * progress * (3 - 2 * progress)));
  };
  let scheduled = false;
  const schedule = () => {
    if (scheduled) {
      return;
    }
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  reducedMotion.addEventListener("change", update);
  update();
}

function initReveal() {
  if (reducedMotion.matches) {
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const element of document.querySelectorAll("[data-reveal]")) {
    if (element.getBoundingClientRect().top > innerHeight) {
      element.classList.add("pending");
      observer.observe(element);
    }
  }
}

function initTracking() {
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-event]");
    if (!link?.dataset.event || !window.plausible) {
      return;
    }
    const props = link.dataset.eventProps ? JSON.parse(link.dataset.eventProps) : undefined;
    const leavesPage = link.target !== "_blank";
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!leavesPage || modified) {
      window.plausible(link.dataset.event, { props });
      return;
    }
    // Navigating right away would cancel the analytics request; the timeout covers ad blockers.
    event.preventDefault();
    const leave = () => {
      clearTimeout(timer);
      location.assign(link.href);
    };
    const timer = setTimeout(leave, NAVIGATION_FALLBACK_MS);
    window.plausible(link.dataset.event, { props, callback: leave });
  });
}

initTheme();
initMenu();
initTabs();
initWindowTilt();
initReveal();
initTracking();
