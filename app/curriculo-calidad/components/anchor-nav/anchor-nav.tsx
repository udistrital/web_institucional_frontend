"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./anchor-nav.module.css";

export type AnchorNavItem = {
  id: string;
  label: string;
};

type AnchorNavProps = {
  items: AnchorNavItem[];
  panels: Record<string, ReactNode>;
};

function getHeaderHeight(): number {
  if (typeof window === "undefined") return 72;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-h")
    .trim();
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 72;
}

function getTabsBarHeight(): number {
  if (typeof window === "undefined") return 0;
  const tabList = document.querySelector<HTMLElement>("[role='tablist']");
  const nav = tabList?.closest<HTMLElement>("[role='tablist']")?.parentElement;
  return nav?.offsetHeight ?? tabList?.offsetHeight ?? 0;
}

export default function AnchorNav({ items, panels }: AnchorNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldScrollRef = useRef(false);

  useEffect(() => {
    if (!shouldScrollRef.current) return;
    shouldScrollRef.current = false;

    const content = contentRef.current;
    if (!content) return;

    const offset = getHeaderHeight() + getTabsBarHeight() + 16;
    const top = window.scrollY + content.getBoundingClientRect().top - offset;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  }, [activeId]);

  return (
    <div className={styles.layout}>
      <aside className={styles.aside}>
        <nav className={styles.nav} aria-label="Subsecciones del comité">
          <ul className={styles.navList}>
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`${styles.navItem} ${
                    activeId === item.id ? styles.navItemActive : ""
                  }`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  onClick={() => {
                    shouldScrollRef.current = true;
                    setActiveId(item.id);
                  }}
                >
                  <span className={styles.navLabel}>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div ref={contentRef} className={styles.content} role="tabpanel" aria-live="polite">
        {panels[activeId]}
      </div>
    </div>
  );
}
