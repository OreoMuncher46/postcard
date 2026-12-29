import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { useMediaQuery } from "./primitives";

const SHOTS = [
  { src: "/images/materials.jpg", alt: "Materials arranged on a low bench", label: "Raw materials", w: 1800, h: 2242 },
  { src: "/images/glass-vessels.jpg", alt: "Glass vessels at rest", label: "Glass vessels", w: 1400, h: 1744 },
  { src: "/images/hand-working.jpg", alt: "A worktable with blotter paper, brass rulers and glass stoppers", label: "Worktable", w: 1400, h: 1750 },
  { src: "/images/finished-flacon.jpg", alt: "Finished flacon in low light", label: "Finished flacon", w: 1600, h: 2000 },
];

const STEPS = [
  { k: "01", t: "Triage", d: "Raw materials are graded by hand. A single harvest may yield only enough for one formula." },
  { k: "02", t: "Maceration", d: "Compounds rest in dark glass for a minimum of forty nights before evaluation." },
  { k: "03", t: "Édition", d: "Each fragrance is produced in numbered batches. We do not restock; we refill." },
  { k: "04", t: "Silence", d: "Before release, the formula sits untouched for a full season. If it survives our memory, it ships." },
];

function CraftShot({ shot, index, progress, reduce, wide }) {
  const travel = wide
    ? [44, 88, 34, 64][index]
    : [6, 10, 5, 8][index];
  const y = useTransform(progress, [0, 1], reduce ? [0, 0] : [travel, -travel]);
  const imgY = useTransform(progress, [0, 1], reduce ? ["0%", "0%"] : ["-2.2%", "2.2%"]);
  return (
    <motion.figure className="craft__shot" style={{ y }}>
      <div className="craft__shot-media">
        <motion.img
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          loading="lazy"
          style={{ y: imgY }}
        />
      </div>
      <figcaption>{shot.label}</figcaption>
    </motion.figure>
  );
}

function Craft() {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const sectionRef = useRef(null);
  const headRef = useRef(null);
  const stepsRef = useRef(null);
  const stripRef = useRef(null);
  const headInView = useInView(headRef, { once: true, amount: 0.35 });
  const stepsInView = useInView(stepsRef, { once: true, amount: 0.25 });
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.78", "end 0.62"],
  });
  const { scrollYProgress: stripProgress } = useScroll({
    target: stripRef,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(sectionProgress, [0, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section className="craft" id="craft" ref={sectionRef}>
      <div className="wrap">
        <div className="craft__head" ref={headRef}>
          <motion.h2
            className="display craft__title"
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: headInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            transition={{ duration: reduce ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            Made slowly, by almost no one.
          </motion.h2>
          <div className="craft__intro">
            <p className="craft__copy">
              Noctis is the work of four perfumers and one apprentice,
              working in a printworks above the Seine. We weigh our own materials,
              bottle by hand, and refuse outside investment. Every step is
              unfashionable on purpose, because fragrance is not a product
              category. It is a record of attention.
            </p>
            <p className="craft__stats">
              4 perfumers <span aria-hidden="true">/</span> 1 apprentice <span aria-hidden="true">/</span> 40 nights rest <span aria-hidden="true">/</span> Numbered editions
            </p>
          </div>
        </div>

        <ol className="craft__steps" ref={stepsRef}>
          <motion.span
            className="craft__steps-line"
            aria-hidden="true"
            style={{ scaleX: lineScale }}
          />
          {STEPS.map((step, index) => (
            <motion.li
              className="craft__step"
              key={step.k}
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: stepsInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : index * 0.09, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="craft__step-num">{step.k}</span>
              <h3 className="craft__step-title">{step.t}</h3>
              <p className="craft__step-text">{step.d}</p>
            </motion.li>
          ))}
        </ol>

        <div className="craft__strip" ref={stripRef}>
          {SHOTS.map((shot, index) => (
            <CraftShot
              key={shot.src}
              shot={shot}
              index={index}
              progress={stripProgress}
              reduce={reduce}
              wide={wide}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export { Craft };
