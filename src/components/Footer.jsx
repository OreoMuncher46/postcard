import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const STATEMENT = "Fragrance composed after dark.";

const COLS = [
  {
    h: "Fragrances",
    items: [
      { label: "Embrun", href: "#embrun" },
      { label: "Salinière", href: "#salinieres" },
      { label: "Veille", href: "#veille" },
      { label: "Lampe", href: "#lampe" },
      { label: "Onde", href: "#onde" },
      { label: "Cendre", href: "#cendre" },
    ],
  },
  {
    h: "Contact",
    items: [
      { label: "Atelier — 18 Quai de Bercy", href: null },
      { label: "Paris, 75012", href: null },
      { label: "archive@noctis.paris", href: "mailto:archive@noctis.paris" },
      { label: "+33 1 44 00 00 00", href: "tel:+33144000000" },
    ],
  },
];

function StatementWord({ word, index, reduce, inView }) {
  return (
    <>
      <span className="footer__word-mask">
        <motion.span
          className="footer__word"
          initial={reduce ? false : { y: "112%" }}
          animate={{ y: inView ? "0%" : "112%" }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : index * 0.055, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
        </motion.span>
      </span>
      {" "}
    </>
  );
}

function Footer() {
  const reduce = useReducedMotion();
  const statementRef = useRef(null);
  const inView = useInView(statementRef, { once: true, amount: 0.5 });
  const words = STATEMENT.split(" ");
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer__top">
          <h2 className="display footer__statement" aria-label={STATEMENT} ref={statementRef}>
            {words.map((word, index) => (
              <StatementWord
                key={`${word}-${index}`}
                word={word}
                index={index}
                reduce={reduce}
                inView={inView}
              />
            ))}
          </h2>
          <div className="footer__action">
            <p className="footer__lede">
              We make six fragrances and no more. When one is gone from our shelves,
              it is gone until we judge the season right to compose it again.
            </p>
            <p className="footer__copy">
              Noctis does not sell through department stores, marketplaces,
              or third-party retailers. Our editions are refilled, not resold.
              If a fragrance is of interest, write to the atelier; we will write back.
            </p>
            <a className="cta" href="mailto:archive@noctis.paris">Write to the atelier</a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col">
            <h3>Maison</h3>
            <p className="footer__brand">NOCTIS</p>
            <p className="footer__about">
              A small house composing fragrance after dark, in a printworks above the Seine.
            </p>
          </div>
          {COLS.map((col) => (
            <div className="footer__col" key={col.h}>
              <h3>{col.h}</h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href
                      ? <a href={item.href}>{item.label}</a>
                      : <span className="footer__text">{item.label}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__base">
          <span>© MMXXV Noctis Paris. All rights reserved.</span>
          <span>Composed in Grasse. Bottled in Paris.</span>
          <span>Fraîcheur — an olfactory biography.</span>
        </div>

        <div className="footer__colophon">
          <span>Typefaces: Archivo and Instrument Sans, SIL Open Font License</span>
          <span>NOCTIS, Paris</span>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
