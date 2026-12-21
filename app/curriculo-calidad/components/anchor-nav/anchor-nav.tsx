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
  children?: AnchorNavItem[];
};

type AnchorNavProps = {
  items: AnchorNavItem[];
  panels: Record<string, ReactNode>;
  ariaLabel?: string;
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

function hasActiveChild(item: AnchorNavItem, activeId: string): boolean {
  return item.children?.some((child) => child.id === activeId) ?? false;
}

export default function AnchorNav({
  items,
  panels,
  ariaLabel = "Subsecciones del comité",
}: AnchorNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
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
  }, [activeId, expandedIds]);

  const selectItem = (id: string) => {
    shouldScrollRef.current = true;
    setActiveId(id);
  };

  const toggleGroup = (item: AnchorNavItem) => {
    if (!item.children?.length) return;
    const isExpanded = expandedIds.includes(item.id);
    if (isExpanded) {
      setExpandedIds((ids) => ids.filter((id) => id !== item.id));
      return;
    }
    setExpandedIds((ids) => [...ids, item.id]);
    selectItem(item.children[0].id);
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.aside}>
        <nav className={styles.nav} aria-label={ariaLabel}>
          <ul className={styles.navList}>
            {items.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expandedIds.includes(item.id);
              const isActive = activeId === item.id;
              const hasActiveDescendant = hasActiveChild(item, activeId);
              const groupId = `anchor-nav-group-${item.id}`;

              return (
                <li key={item.id} className={hasChildren ? styles.navGroup : undefined}>
                  <button
                    type="button"
                    className={`${styles.navItem} ${
                      isActive || hasActiveDescendant ? styles.navItemActive : ""
                    } ${hasChildren ? styles.navItemParent : ""}`}
                    aria-current={
                      isActive || hasActiveDescendant ? "true" : undefined
                    }
                    aria-expanded={hasChildren ? isExpanded : undefined}
                    aria-controls={hasChildren ? groupId : undefined}
                    onClick={() =>
                      hasChildren ? toggleGroup(item) : selectItem(item.id)
                    }
                  >
                    <span className={styles.navLabel}>{item.label}</span>
                    {hasChildren && (
                      <span className={styles.chevron} aria-hidden="true">
                        {isExpanded ? "⌃" : "⌄"}
                      </span>
                    )}
                  </button>
                  {hasChildren && (
                    <ul
                      id={groupId}
                      className={styles.childrenList}
                      hidden={!isExpanded}
                    >
                      {item.children?.map((child) => {
                        const childIsActive = activeId === child.id;
                        return (
                          <li key={child.id}>
                            <button
                              type="button"
                              className={`${styles.navItem} ${styles.navItemChild} ${
                                childIsActive ? styles.navItemActive : ""
                              }`}
                              aria-current={
                                childIsActive ? "true" : undefined
                              }
                              onClick={() => selectItem(child.id)}
                            >
                              <span className={styles.navLabel}>{child.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <div ref={contentRef} className={styles.content} role="tabpanel" aria-live="polite">
        {panels[activeId]}
      </div>
    </div>
  );
}
