import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const PHIL_IMG = "/images/materials.jpg";
const QUOTE = "We compose only after the light has gone.";
const WORDS = QUOTE.split(" ");

function QuoteWord({ word, index, total, progress, reduce }) {
  const start = (index / total) * 0.76;
  const end = Math.min(1, start + 0.24);
  const opacity = useTransform(progress, [start, end], reduce ? [1, 1] : [0.16, 1]);
  const y = useTransform(progress, [start, end], reduce ? [0, 0] : [10, 0]);
  return (
    <>
      <motion.span className="manifesto__word" style={{ opacity, y }}>{word}</motion.span>
      {index < total - 1 ? " " : null}
    </>
  );
}

function Philosophy() {
  const reduce = useReducedMotion();
  const quoteRef = useRef(null);
  const figureRef = useRef(null);

  const { scrollYProgress: quoteProgress } = useScroll({
    target: quoteRef,
    offset: ["start 0.84", "end 0.46"],
  });
  const { scrollYProgress: figureProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "end start"],
  });

  const discY = useTransform(figureProgress, [0, 1], reduce ? [0, 0] : [-34, 38]);
  const discScale = useTransform(figureProgress, [0, 1], reduce ? [1, 1] : [0.86, 1.08]);
  const shapeY = useTransform(figureProgress, [0, 1], reduce ? [0, 0] : [26, -26]);
  const imageY = useTransform(figureProgress, [0, 1], reduce ? ["0%", "0%"] : ["-3%", "3%"]);

  return (
    <section className="manifesto" id="philosophy">
      <div className="wrap manifesto__grid">
        <div className="manifesto__lead">
          <h2 className="manifesto__quote display" ref={quoteRef}>
            {WORDS.map((word, i) => (
              <QuoteWord
                key={`${word}-${i}`}
                word={word}
                index={i}
                total={WORDS.length}
                progress={quoteProgress}
                reduce={reduce}
              />
            ))}
          </h2>
          <motion.p
            className="manifesto__sub"
            initial={reduce ? false : { opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Night is our workshop — its patience, our method.
          </motion.p>
          <ul className="manifesto__meta">
            <li>Grasse, France</li>
            <li>Six formulas</li>
            <li>Refilled, never resold</li>
          </ul>
        </div>

        <div className="manifesto__side">
          <figure className="manifesto__figure" ref={figureRef}>
            <motion.div
              className="manifesto__disc"
              aria-hidden="true"
              style={{ y: discY, scale: discScale }}
            />
            <motion.div className="manifesto__arch" style={{ y: shapeY }}>
              <motion.img
                src={PHIL_IMG}
                alt="Raw perfume materials arranged on a pale stone bench"
                width="1800"
                height="2242"
                loading="lazy"
                style={{ y: imageY }}
              />
            </motion.div>
          </figure>
          <div className="manifesto__copy">
            <p className="manifesto__lede">
              A perfume is not made to be recognised. It is made to be
              remembered incorrectly — felt as weather, mistaken for a memory.
            </p>
            <p className="manifesto__body">
              NOCTIS is a small house. Six fragrances, no more, built slowly over
              five years in a converted printworks above the Seine. Each formula is
              written by hand and kept in a single notebook, then abandoned for a
              season before it is touched again.
            </p>
            <p className="manifesto__body">
              We do not chase trends, seasons, or celebrity. We pursue the condition
              of scent as the night pursues the day — quietly, and without arrival.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Philosophy };
