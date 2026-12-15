import DocumentCard, {
  type DocumentKind,
} from "@/components/common/document-card/document-card";
import type { ProcesosDocumentosNormatividad } from "@/services/procesos-documentos-normatividad";
import RequerimientosTabs, {
  type PestanaRequerimiento,
} from "../requerimientos-tabs/requerimientos-tabs";
import styles from "./procesos-documentos-normatividad.module.css";

type ProcesosDocumentosNormatividadProps = {
  contenido: ProcesosDocumentosNormatividad;
};

function tipoDeDocumento(url: string): DocumentKind {
  const extension = url.split(/[?#]/)[0].split(".").pop()?.toLowerCase();
  if (extension === "ppt" || extension === "pptx") return "pptx";
  if (extension === "doc" || extension === "docx") return "doc";
  if (extension === "pdf") return "pdf";
  return "enlace";
}

function DocumentosGuia({
  documentos,
}: {
  documentos: ProcesosDocumentosNormatividad["documentosGuia"];
}) {
  return (
    <div className={styles.documentsGrid}>
      {documentos.map((documento) =>
        documento.url ? (
          <DocumentCard
            className={styles.documentCard}
            description={documento.description}
            href={documento.url}
            key={`${documento.title}-${documento.url}`}
            kind={tipoDeDocumento(documento.url)}
            label={documento.title}
          />
        ) : (
          <article className={styles.documentCardUnavailable} key={documento.title}>
            <span className={styles.unavailableLabel}>{documento.title}</span>
            {documento.description && (
              <span className={styles.unavailableDescription}>
                {documento.description}
              </span>
            )}
            <span className={styles.unavailableMeta}>Enlace no disponible</span>
          </article>
        ),
      )}
    </div>
  );
}

function Normatividad({
  categorias,
}: {
  categorias: ProcesosDocumentosNormatividad["normatividad"];
}) {
  return (
    <div className={styles.normatividadList}>
      {categorias
        .filter((categoria) => categoria.items.length > 0)
        .map((categoria) => (
          <details className={styles.category} key={categoria.id}>
            <summary>
              <span>{categoria.title}</span>
              <span className={styles.count}>
                {categoria.items.length} {categoria.items.length === 1 ? "norma" : "normas"}
              </span>
            </summary>
            <ul className={styles.normaList}>
              {categoria.items.map((norma) => (
                <li className={styles.norma} key={`${norma.title}-${norma.url ?? "sin-enlace"}`}>
                  {norma.url ? (
                    <a
                      className={styles.normaLink}
                      href={norma.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {norma.title}
                    </a>
                  ) : (
                    <span className={styles.normaTitle}>{norma.title}</span>
                  )}
                  {norma.description && (
                    <p className={styles.normaDescription}>{norma.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </details>
        ))}
    </div>
  );
}

export default function ProcesosDocumentosNormatividad({
  contenido,
}: ProcesosDocumentosNormatividadProps) {
  const pestanas: PestanaRequerimiento[] = [
    {
      id: "procesos-procedimientos",
      label: "Procesos y procedimientos",
      content: contenido.procesosHtml ? (
        <div
          className={styles.richText}
          dangerouslySetInnerHTML={{ __html: contenido.procesosHtml }}
        />
      ) : null,
    },
    {
      id: "documentos-guia",
      label: "Documentos guía",
      content: <DocumentosGuia documentos={contenido.documentosGuia} />,
    },
    {
      id: "normatividad",
      label: "Normatividad",
      content: <Normatividad categorias={contenido.normatividad} />,
    },
  ];

  return (
    <RequerimientosTabs
      ariaLabel="Procesos, documentos y normatividad del registro calificado"
      idPrefix="registro-documentacion"
      requerimientos={pestanas}
    />
  );
}
