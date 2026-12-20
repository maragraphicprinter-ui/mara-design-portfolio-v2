import { useRef, useState } from "react";
import {
  ALL,
  categoriesInUse,
  categoryLabels,
  matchesCategory,
  workAlt,
  workFit,
  workLabel,
  works,
  type Work,
} from "../lib/mara-content";

export function MaraGallery({
  category,
  onCategory,
}: {
  category: string;
  onCategory: (category: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<Work | null>(null);
  return (
    <>
      <div className="cats" id="cats" aria-label="Catégories de réalisations">
        {[ALL, ...categoriesInUse()].map((key) => (
          <button
            key={key}
            type="button"
            className={category === key ? "on" : undefined}
            aria-pressed={category === key}
            onClick={() => onCategory(key)}
          >
            {key === ALL ? "Tous" : (categoryLabels[key] ?? key)}
          </button>
        ))}
      </div>
      <div className="rg" id="rg">
        {works.map((work) => (
          <figure
            key={work.image}
            className="rt crop"
            data-fit={workFit(work)}
            data-cat={work.category + (work.video ? " video" : "")}
            hidden={!matchesCategory(work, category)}
          >
            <button
              type="button"
              className="im"
              aria-label={`Agrandir : ${workAlt(work)}`}
              onClick={(event) => {
                opener.current = event.currentTarget;
                setSelected(work);
                dialog.current?.showModal();
              }}
            >
              <img
                src={work.image}
                alt={workAlt(work)}
                width={work.width}
                height={work.height}
                loading="lazy"
              />
              {work.video && (
                <span className="pb" aria-hidden="true">
                  ▶
                </span>
              )}
            </button>
            <figcaption>
              <b>{work.name}</b>
              <span>{workLabel(work)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog
        id="lx"
        ref={dialog}
        aria-label="Agrandissement"
        onClose={() => {
          setSelected(null);
          opener.current?.focus();
        }}
        onClick={(event) => {
          if (!(event.target instanceof HTMLVideoElement)) dialog.current?.close();
        }}
      >
        <button type="button" className="lx-close" aria-label="Fermer l’agrandissement" autoFocus>
          ×
        </button>
        {selected &&
          (selected.video ? (
            <video
              src={selected.video}
              poster={selected.image}
              controls
              playsInline
              autoPlay
              preload="none"
            />
          ) : (
            <img
              src={selected.image}
              alt={workAlt(selected)}
              width={selected.width}
              height={selected.height}
            />
          ))}
      </dialog>
    </>
  );
}
