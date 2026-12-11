"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { campusNavigation, type NavigationItem } from "../shared/navigation"
import { fullWidthMenuVariants, menuSectionVariants } from "../../dropdown-motion"
import styles from "../main-menu.module.css"
import { Rows } from "../shared/icons"
import MenuIcon from "../shared/menu-icon"

type CampusProps = {
  isOpen: boolean
  onToggle?: () => void;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

function groupSectionsIntoColumns(items: NavigationItem[]): NavigationItem[][] {
  return items.reduce<NavigationItem[][]>((columns, item) => {
    const previousColumn = columns[columns.length - 1]
    if (item.columnGroup && previousColumn?.[0]?.columnGroup === item.columnGroup) {
      previousColumn.push(item)
    } else {
      columns.push([item])
    }
    return columns
  }, [])
}

export default function Campus({ isOpen, onToggle, onClose, onMouseEnter, onMouseLeave }: CampusProps) {
  const campusColumns = groupSectionsIntoColumns(campusNavigation.children ?? [])

  return (
    <div className={`${styles.menuWrapper} ${isOpen ? styles.menuWrapperOpen : ""}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={styles.menuTrigger}
      >
        CAMPUS
        <Rows isOpen={isOpen} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.menuFullWidth}
            variants={fullWidthMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ transformOrigin: "top center" }}
          >
          <div
            className={styles.menuColumns}
            style={{
              gridTemplateColumns: `repeat(${campusColumns.length || 1}, minmax(0, 1fr))`,
            }}
          >
            {campusColumns.map((column, index) => (
              <motion.section
                key={column[0].href}
                variants={menuSectionVariants}
                className={index % 2 === 0 ? styles.menuColumnGray : styles.menuColumnWhite}
              >
                {column.map((section) => (
                  <div key={section.href}>
                    <Link
                      href={section.href}
                      onClick={onClose}
                      className={styles.menuSectionLink}
                    >
                      <MenuIcon label={section.label} />
                      {section.label}
                    </Link>

                    {section.children?.length ? (
                      <ul className={styles.menuChildList}>
                        {section.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className={styles.menuItemLink}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </motion.section>
            ))}
          </div>
                    <Link
            href={campusNavigation.href}
            onClick={onClose}
            className={styles.menuFeaturedLink}
          >
            Campus virtual
          </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
