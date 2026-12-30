import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import DocumentCard from "@/components/common/document-card/document-card";
import { formatearFechaCorta, formatearFechaLarga } from "@/lib/fechas";
import {
  getBoletinesPqrs,
  getBoletinPqrsBySlug,
  getRecentBoletinesPqrs,
} from "@/services/boletines-pqrs";
import PqrsContactFooter from "../../pqrs-contact-footer";
import PqrsHero from "../../pqrs-hero";
import styles from "./page.module.css";

type BoletinDetailParams = { slug: string };

export async function generateStaticParams(): Promise<BoletinDetailParams[]> {
  const bulletins = await getBoletinesPqrs();
  return bulletins.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<BoletinDetailParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const boletin = await getBoletinPqrsBySlug(slug);

  if (!boletin) {
    return { title: "Boletín no encontrado" };
  }

  return {
    title: `${boletin.title} | Unidad de Quejas, Reclamos y Atención al Ciudadano`,
    description: boletin.summary,
  };
}

export default async function BoletinPqrsDetailPage({
  params,
}: {
  params: Promise<BoletinDetailParams>;
}) {
  const { slug } = await params;
  const boletin = await getBoletinPqrsBySlug(slug);
  if (!boletin) notFound();

  const recentBulletins = await getRecentBoletinesPqrs(boletin.id, 5);
  const contentHtml = boletin.contentHtml.trim();

  return (
    <main className={styles.page}>
      <PqrsHero asHeading={false} />
      <BreadCrumbs variant="onDark" />

      <div className={styles.layout}>
        <article className={styles.article}>
          <header className={styles.header}>
            <Link
              id="volver"
              className={styles.back}
              href="/pqrs#atencion-ciudadano-pqrs/boletines"
            >
              <svg
                className={styles.backIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
              Volver a boletines de PQRS
            </Link>

            <span className={styles.badge}>
              Boletín informativo · {boletin.period}
            </span>

            <h1 className={styles.title}>{boletin.title}</h1>

            <div className={styles.meta}>
              <p className={styles.metaItem}>
                <span className={styles.metaLabel}>Publicado</span>
                <span className={styles.metaValue}>
                  <time dateTime={boletin.publishedAt}>
                    {formatearFechaLarga(boletin.publishedAt)}
                  </time>
                </span>
              </p>
              <p className={styles.metaItem}>
                <span className={styles.metaLabel}>Dependencia</span>
                <span className={styles.metaValue}>{boletin.source}</span>
              </p>
            </div>
          </header>

          {boletin.imageUrl ? (
            <figure className={styles.figure}>
              <Image
                src={boletin.imageUrl}
                alt={boletin.imageAlt || boletin.title}
                width={0}
                height={0}
                sizes="(max-width: 1024px) 100vw, 42rem"
                className={styles.image}
                priority
                unoptimized
              />
              {boletin.imageAlt ? (
                <figcaption className={styles.caption}>
                  {boletin.imageAlt}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          <div className={styles.content}>
            <p className={styles.lead}>{boletin.summary}</p>

            {contentHtml ? (
              <div
                className={styles.body}
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />
            ) : null}

            {boletin.pdfUrl ? (
              <div className={styles.attachmentSection}>
                <p className={styles.attachmentLabel}>Soporte descargable</p>
                <DocumentCard
                  label={`Versión en PDF — ${boletin.period}`}
                  href={boletin.pdfUrl}
                  kind="pdf"
                  hideArrowOnMobile
                />
              </div>
            ) : null}
          </div>
        </article>

        {recentBulletins.length > 0 ? (
          <aside className={styles.sidebar} aria-label="Últimos boletines">
            <h2 className={styles.sidebarTitle}>Últimos boletines</h2>
            <ul className={styles.sidebarList}>
              {recentBulletins.map((item) => (
                <li key={item.id}>
                  <Link
                    className={styles.recentCard}
                    href={`${item.href}#volver`}
                  >
                    <span className={styles.recentBadge}>{item.period}</span>
                    <span className={styles.recentTitle}>{item.title}</span>
                    <time
                      className={styles.recentDate}
                      dateTime={item.publishedAt}
                    >
                      {formatearFechaCorta(item.publishedAt)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>

      <PqrsContactFooter />
    </main>
  );
}
