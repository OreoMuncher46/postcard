import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";

import { useLockBody } from "./primitives";

const FILM_IMG = "/images/hand-working.jpg";

function Film() {
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const headRef = useRef(null);
  const plateRef = useRef(null);
  const reduce = useReducedMotion();
  const headInView = useInView(headRef, { once: true, amount: 0.35 });
  const plateInView = useInView(plateRef, { once: true, amount: 0.2 });
  const [open, setOpen] = useState(false);

  useLockBody(open);

  useEffect(() => {
    if (!open) return undefined;
    const previous = triggerRef.current;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  const ease = [0.16, 1, 0.3, 1];

  return (
    <>
      <section className="film" id="film">
        <div className="wrap">
          <div className="film__head" ref={headRef}>
            <motion.h2
              className="display film__title"
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: headInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
              transition={{ duration: reduce ? 0 : 0.85, ease }}
            >
              After the light has gone.
            </motion.h2>
            <div className="film__intro">
              <p className="film__copy">
                Filmed over four nights in a disused printworks near Bercy,
                on a single handheld 16mm camera. No music, no dialogue.
                Only the house, the formulas, and the long blue hour before dawn.
              </p>
              <dl className="film__specs">
                <dt>Director</dt><dd>L. Vasseur</dd>
                <dt>Format</dt><dd>16mm, no sync sound</dd>
                <dt>Length</dt><dd>3 minutes 12</dd>
                <dt>Location</dt><dd>Bercy, Paris</dd>
              </dl>
            </div>
          </div>

          <div className="film__plate-wrap" ref={plateRef}>
          <motion.figure
            className="film__plate"
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: plateInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            transition={{ duration: reduce ? 0 : 1, ease }}
          >
            <div className="film__frame">
              <img className="film__bg" src={FILM_IMG} alt="" aria-hidden="true" />
              <button
                ref={triggerRef}
                type="button"
                className="film__trigger"
                onClick={() => setOpen(true)}
                aria-label="Open campaign film preview: Le Souffle — une nuit"
              >
                <span className="film__center">
                  <span className="film__play" aria-hidden="true"><span /></span>
                  <span className="film__view">View preview</span>
                  <span className="film__name">Le Souffle — une nuit</span>
                  <span className="film__meta">Campaign preview, MMXXV</span>
                </span>
              </button>
            </div>
            <figcaption className="film__caption">
              <span>Campaign film, preview still</span>
              <span>Plate 07</span>
            </figcaption>
          </motion.figure>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className="film-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: reduce ? 0.01 : 0.16, ease } }}
            transition={{ duration: reduce ? 0.01 : 0.2, ease }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="film-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="film-dialog-title"
              aria-describedby="film-dialog-desc"
              initial={{ scale: reduce ? 1 : 0.95, y: reduce ? 0 : 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: reduce ? 1 : 0.97, y: reduce ? 0 : 12, opacity: 0, transition: { duration: reduce ? 0.01 : 0.18, ease } }}
              transition={{ duration: reduce ? 0.01 : 0.24, ease }}
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                className="film-dialog__img"
                src={FILM_IMG}
                alt="A perfumer's worktable with glass vessels and blotter paper"
                initial={{ scale: reduce ? 1 : 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: reduce ? 0.01 : 0.9, ease }}
              />
              <motion.div
                className="film-dialog__overlay"
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.01 : 0.45, delay: reduce ? 0 : 0.1, ease }}
              >
                <p className="film-dialog__eyebrow">Campaign preview</p>
                <h3 id="film-dialog-title" className="film-dialog__title">
                  Le Souffle — une nuit
                </h3>
                <p id="film-dialog-desc" className="film-dialog__copy">
                  The film is not available to watch online yet.
                </p>
              </motion.div>
              <button
                ref={closeRef}
                type="button"
                className="film-dialog__close"
                onClick={() => setOpen(false)}
                aria-label="Close campaign preview"
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export { Film };
