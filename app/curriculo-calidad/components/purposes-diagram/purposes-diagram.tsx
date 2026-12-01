"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { Settings } from "lucide";

import { buildRing } from "./geometry";
import LucideIcon from "./lucide-icon";
import { PURPOSES, type Purpose } from "./purposes";
import styles from "./purposes-diagram.module.css";

const VIEW_MIN = -20;
const VIEW_SIZE = 640;
const CENTER = 300;
const OUTER_RADIUS = 290;
const INNER_RADIUS = 108;

const RING = buildRing({
  count: PURPOSES.length,
  cx: CENTER,
  cy: CENTER,
  outerRadius: OUTER_RADIUS,
  innerRadius: INNER_RADIUS,
  firstCenterDeg: 8,
  gapDeg: 1.4,
  popDistance: 12,
});

/** Convierte unidades del viewBox a porcentaje del ancho del diagrama. */
// Se redondea para que el HTML del servidor y del cliente sean idénticos.
const fixed = (value: number) => Number(value.toFixed(3));
const toPercent = (value: number) => fixed(((value - VIEW_MIN) / VIEW_SIZE) * 100);
const toContainerWidth = (value: number) => `${fixed((value / VIEW_SIZE) * 100)}cqw`;

/** Mezcla un color #rrggbb con blanco (amount > 0) o negro (amount < 0). */
function shade(hex: string, amount: number): string {
  const target = amount >= 0 ? 255 : 0;
  const weight = Math.abs(amount);
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    return Math.round(value + (target - value) * weight)
      .toString(16)
      .padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

function PurposeText({ purpose }: { purpose: Purpose }) {
  return (
    <p className={styles.detailText}>
      <strong>{purpose.title}</strong> {purpose.description}
    </p>
  );
}

export default function PurposesDiagram() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  const emphasisId = hoverId ?? activeId;
  const activePurpose = PURPOSES.find((purpose) => purpose.id === activeId);

  const toggle = (id: string) =>
    setActiveId((current) => (current === id ? null : id));

  const handleSegmentKey = (event: KeyboardEvent, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle(id);
    }
  };

  return (
    <section
      aria-labelledby="purposes-title"
      className={styles.section}
      onKeyDown={(event) => {
        if (event.key === "Escape") setActiveId(null);
      }}
    >
      <div className={styles.inner}>
        <div className={styles.layout}>
            <header className={styles.header}>
              <h2 className={styles.title} id="purposes-title">
                Propósitos del Subsistema de <span>Currículo y Calidad</span>
              </h2>
              <p className={styles.hint}>
                Selecciona una etapa para conocer su detalle.
              </p>
            </header>

          {/* Escritorio y tableta: anillo interactivo. */}
          <div className={styles.diagram}>
            <svg
              className={styles.ring}
              viewBox={`${VIEW_MIN} ${VIEW_MIN} ${VIEW_SIZE} ${VIEW_SIZE}`}
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient
                  cx={CENTER}
                  cy={CENTER}
                  gradientUnits="userSpaceOnUse"
                  id="purposes-hub"
                  r={INNER_RADIUS}
                >
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#e9e8e4" />
                </radialGradient>
                {PURPOSES.map((purpose) => (
                  <radialGradient
                    cx={CENTER}
                    cy={CENTER}
                    gradientUnits="userSpaceOnUse"
                    id={`purposes-grad-${purpose.id}`}
                    key={purpose.id}
                    r={OUTER_RADIUS}
                  >
                    <stop offset="0.4" stopColor={shade(purpose.color, -0.08)} />
                    <stop offset="0.7" stopColor={purpose.color} />
                    <stop offset="1" stopColor={shade(purpose.color, 0.14)} />
                  </radialGradient>
                ))}
              </defs>
              <circle
                cx={CENTER}
                cy={CENTER}
                fill="url(#purposes-hub)"
                r={INNER_RADIUS - 14}
                stroke="#dededa"
                strokeWidth={10}
              />
              <LucideIcon
                className={styles.gear}
                height={132}
                node={Settings}
                strokeWidth={1.2}
                width={132}
                x={CENTER - 66}
                y={CENTER - 66}
              />
              {PURPOSES.map((purpose, index) => {
                const layout = RING[index];
                const isActive = purpose.id === activeId;
                const isDimmed = emphasisId !== null && emphasisId !== purpose.id;

                return (
                  <g
                    aria-label={`Propósito ${purpose.number}: ${purpose.title}`}
                    aria-pressed={isActive}
                    className={styles.segment}
                    data-active={isActive}
                    data-dimmed={isDimmed}
                    data-emphasis={emphasisId === purpose.id}
                    key={purpose.id}
                    onBlur={() => setHoverId(null)}
                    onClick={() => toggle(purpose.id)}
                    onFocus={() => setHoverId(purpose.id)}
                    onKeyDown={(event) => handleSegmentKey(event, purpose.id)}
                    role="button"
                    style={
                      {
                        "--pop-x": `${layout.offset.x}px`,
                        "--pop-y": `${layout.offset.y}px`,
                      } as CSSProperties
                    }
                    tabIndex={0}
                  >
                    <path d={layout.path} fill={`url(#purposes-grad-${purpose.id})`} />
                  </g>
                );
              })}
            </svg>

            {PURPOSES.map((purpose, index) => {
              const layout = RING[index];
              return (
                <div
                  aria-hidden="true"
                  className={styles.label}
                   data-dimmed={emphasisId !== null && emphasisId !== purpose.id}
                   data-emphasis={emphasisId === purpose.id}
                   key={purpose.id}
                   onPointerEnter={(event) => {
                     if (event.pointerType === "mouse") setHoverId(purpose.id);
                   }}
                   onPointerLeave={(event) => {
                     if (event.pointerType === "mouse") setHoverId(null);
                   }}
                   style={
                    {
                      color: purpose.textColor,
                      left: `${toPercent(layout.center.x)}%`,
                      top: `${toPercent(layout.center.y)}%`,
                      "--pop-x": toContainerWidth(layout.offset.x),
                      "--pop-y": toContainerWidth(layout.offset.y),
                    } as CSSProperties
                  }
                >
                  <LucideIcon className={styles.labelIcon} node={purpose.icon} />
                  <span className={styles.labelNumber}>{purpose.number}</span>
                  <span className={styles.labelTitle}>{purpose.title}</span>
                </div>
              );
            })}
          </div>

            <aside
              aria-live="polite"
              className={styles.panel}
              style={
                activePurpose
                  ? ({ "--panel-color": activePurpose.color } as CSSProperties)
                  : undefined
              }
            >
              {activePurpose ? (
                <div className={styles.detail} key={activePurpose.id}>
                  <span aria-hidden="true" className={styles.watermark}>
                    {activePurpose.number}
                  </span>
                  <div className={styles.detailHead}>
                    <span
                      className={styles.chipLarge}
                      style={{
                        background: activePurpose.color,
                        color: activePurpose.textColor,
                      }}
                    >
                      <LucideIcon node={activePurpose.icon} size={24} />
                    </span>
                    <p className={styles.panelEyebrow}>
                      Propósito {activePurpose.number}
                    </p>
                  </div>
                  <PurposeText purpose={activePurpose} />
                  <button
                    className={styles.backButton}
                    onClick={() => setActiveId(null)}
                    type="button"
                  >
                    Ver todas las etapas
                  </button>
                </div>
              ) : (
                <div className={styles.index} key="index">
                  <p className={styles.panelEyebrow}>Las 7 etapas</p>
                  <ol className={styles.indexList}>
                    {PURPOSES.map((purpose) => (
                      <li key={purpose.id}>
                        <button
                          className={styles.indexButton}
                          data-emphasis={hoverId === purpose.id}
                          onBlur={() => setHoverId(null)}
                          onClick={() => toggle(purpose.id)}
                          onFocus={() => setHoverId(purpose.id)}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setHoverId(purpose.id);
                          }}
                          onPointerLeave={(event) => {
                            if (event.pointerType === "mouse") setHoverId(null);
                          }}
                          type="button"
                        >
                          <span
                            className={styles.chip}
                            style={{
                              background: purpose.color,
                              color: purpose.textColor,
                            }}
                          >
                            <LucideIcon node={purpose.icon} size={18} />
                          </span>
                          <span className={styles.indexNumber}>{purpose.number}</span>
                          <span className={styles.indexTitle}>{purpose.title}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </aside>

          {/* Vista móvil: acordeón vertical. */}
          <ol className={styles.accordion}>
            {PURPOSES.map((purpose) => {
              const isOpen = purpose.id === activeId;
              return (
                <li className={styles.accordionItem} key={purpose.id}>
                  <h3 className={styles.accordionHeading}>
                    <button
                      aria-controls={`purpose-panel-${purpose.id}`}
                      aria-expanded={isOpen}
                      className={styles.accordionButton}
                      id={`purpose-button-${purpose.id}`}
                      onClick={() => toggle(purpose.id)}
                      style={{ background: purpose.color, color: purpose.textColor }}
                      type="button"
                    >
                      <LucideIcon node={purpose.icon} size={24} />
                      <span className={styles.accordionNumber}>{purpose.number}</span>
                      <span className={styles.accordionTitle}>{purpose.title}</span>
                      <span aria-hidden="true" className={styles.chevron} />
                    </button>
                  </h3>
                  <div
                    aria-labelledby={`purpose-button-${purpose.id}`}
                    className={styles.accordionPanel}
                    hidden={!isOpen}
                    id={`purpose-panel-${purpose.id}`}
                    role="region"
                    style={{ borderColor: purpose.color }}
                  >
                    <PurposeText purpose={purpose} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
