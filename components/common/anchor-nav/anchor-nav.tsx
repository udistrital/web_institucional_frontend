"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./anchor-nav.module.css";

export type AnchorNavItem = {
  id: string;
  label: string;
};

export type AnchorNavGroup = {
  id: string;
  label: string;
  items: AnchorNavItem[];
};

type AnchorNavProps = {
  items: AnchorNavItem[];
  panels: Record<string, ReactNode>;
  groups?: AnchorNavGroup[];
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

export default function AnchorNav({
  items,
  panels,
  groups,
  ariaLabel = "Navegación por secciones",
}: AnchorNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(
    () => {
      const firstGroup = groups?.find((group) => group.items.length > 0);
      return firstGroup?.id ?? null;
    },
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const shouldScrollRef = useRef(false);
  const mobileNavId = useId();
  const activeLabel =
    groups?.find((group) => group.id === activeId)?.label ??
    groups
      ?.flatMap((group) => group.items)
      .find((item) => item.id === activeId)?.label ??
    items.find((item) => item.id === activeId)?.label ??
    "Secciones";

  const updateHashSubId = (nextSubId: string) => {
    if (typeof window === "undefined") return;
    const [tabId] = window.location.hash.replace("#", "").split("/");
    if (tabId) {
      window.history.replaceState(null, "", `#${tabId}/${nextSubId}`);
    }
  };

  useEffect(() => {
    const applySubHash = (scroll: boolean) => {
      const [, subId] = window.location.hash.replace("#", "").split("/");
      if (!subId || !Object.prototype.hasOwnProperty.call(panels, subId)) {
        return;
      }
      if (scroll) {
        shouldScrollRef.current = true;
      }
      setActiveId(subId);
      if (groups) {
        const parentGroup = groups.find((group) =>
          group.items.some((item) => item.id === subId),
        );
        setExpandedGroupId(parentGroup?.id ?? null);
      }
    };

    applySubHash(false);
    const onHashChange = () => applySubHash(true);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [groups, panels]);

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
        <button
          type="button"
          className={styles.mobileNavToggle}
          aria-expanded={isMobileNavOpen}
          aria-controls={mobileNavId}
          onClick={() => setIsMobileNavOpen((isOpen) => !isOpen)}
        >
          <span className={styles.mobileNavToggleText}>
            <span className={styles.mobileNavCaption}>Sección actual</span>
            <span className={styles.mobileNavCurrent}>{activeLabel}</span>
          </span>
          <span className={styles.mobileNavAction}>
            {isMobileNavOpen ? "Cerrar" : "Cambiar"}
          </span>
        </button>
        <nav
          id={mobileNavId}
          className={`${styles.nav} ${groups ? styles.groupedNav : ""} ${
            isMobileNavOpen ? styles.mobileNavOpen : ""
          }`}
          aria-label={ariaLabel}
        >
          <ul className={styles.navList}>
            {groups
              ? groups.map((group) => {
                  if (group.items.length === 0) {
                    const hasPanel = Object.prototype.hasOwnProperty.call(
                      panels,
                      group.id,
                    );
                    return (
                      <li key={group.id}>
                        <button
                          type="button"
                          className={`${styles.navItem} ${
                            styles.navGroupStandalone
                          } ${
                            hasPanel && activeId === group.id
                              ? styles.navItemActive
                              : ""
                          }`}
                          aria-current={
                            hasPanel && activeId === group.id
                              ? "true"
                              : undefined
                          }
                          onClick={() => {
                            setExpandedGroupId(null);
                            setIsMobileNavOpen(false);
                            if (hasPanel) {
                              shouldScrollRef.current = true;
                              updateHashSubId(group.id);
                              setActiveId(group.id);
                            }
                          }}
                        >
                          <span className={styles.navLabel}>
                            {group.label}
                          </span>
                        </button>
                      </li>
                    );
                  }

                  const isExpanded = expandedGroupId === group.id;
                  const groupItemsId = `anchor-nav-${group.id}`;
                  return (
                    <li className={styles.navGroup} key={group.id}>
                      <button
                        type="button"
                        className={styles.navGroupToggle}
                        aria-expanded={isExpanded}
                        aria-controls={groupItemsId}
                        onClick={() => {
                          setExpandedGroupId(isExpanded ? null : group.id);
                        }}
                      >
                        {group.label}
                        <span aria-hidden="true">
                          {isExpanded ? "-" : "+"}
                        </span>
                      </button>
                      {isExpanded ? (
                        <ul
                          id={groupItemsId}
                          className={styles.navSubList}
                        >
                          {group.items.map((item) => {
                            const hasPanel = Object.prototype.hasOwnProperty.call(
                              panels,
                              item.id,
                            );
                            return (
                              <li key={item.id}>
                                {hasPanel ? (
                                  <button
                                    type="button"
                                    className={`${styles.navItem} ${styles.navSubItem} ${
                                      activeId === item.id
                                        ? styles.navItemActive
                                        : ""
                                    }`}
                                    aria-current={
                                      activeId === item.id ? "true" : undefined
                                    }
                                    onClick={() => {
                                      shouldScrollRef.current = true;
                                      updateHashSubId(item.id);
                                      setActiveId(item.id);
                                      setIsMobileNavOpen(false);
                                    }}
                                  >
                                    <span className={styles.navLabel}>
                                      {item.label}
                                    </span>
                                  </button>
                                ) : (
                                  <span
                                    className={`${styles.navItem} ${styles.navSubItem} ${styles.navSubItemUnavailable}`}
                                  >
                                    {item.label}
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                })
              : items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`${styles.navItem} ${
                        activeId === item.id ? styles.navItemActive : ""
                      }`}
                      aria-current={activeId === item.id ? "true" : undefined}
                      onClick={() => {
                        shouldScrollRef.current = true;
                        updateHashSubId(item.id);
                        setActiveId(item.id);
                        setIsMobileNavOpen(false);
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
