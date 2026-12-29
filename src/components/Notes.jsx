import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { FRAGRANCES } from "../data/fragrances";

function tracePath(index, layer) {
  const base = [22, 55, 88][layer];
  const amp = [13, 16, 11][layer] * (0.85 + ((index * 7) % 5) * 0.06);
  const freq = 2 + layer * 0.65 + (index % 3) * 0.28;
  const phase = index * 0.95 + layer * 1.6;
  let d = `M 0 ${base}`;
  for (let x = 0; x <= 640; x += 8) {
    const t = x / 640;
    const envelope = Math.sin(Math.PI * t);
    const y =
      base +
      Math.sin(t * Math.PI * 2 * freq + phase) * amp * envelope +
      Math.sin(t * Math.PI * 2 * freq * 1.9 + phase * 0.6) * amp * 0.28 * envelope;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  return d;
}

function ScentTrace({ index, active }) {
  const reduce = useReducedMotion();
  const layers = [0, 1, 2];
  const pulsePath = tracePath(index, 1);
  return (
    <svg
      className="scent-trace"
      viewBox="0 0 640 110"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {[18, 55, 92].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} className="scent-trace__rule" />
      ))}
      {layers.map((layer) => (
        <motion.path
          key={layer}
          d={tracePath(index, layer)}
          className={layer === 1 ? "scent-trace__line scent-trace__line--accent" : "scent-trace__line"}
          fill="none"
          stroke="currentColor"
          strokeWidth={layer === 1 ? 1.8 : 1.1}
          vectorEffect="non-scaling-stroke"
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : layer * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      {!reduce && (
        <motion.path
          d={pulsePath}
          className="scent-trace__pulse"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength="640"
          strokeDasharray="48 592"
          initial={{ strokeDashoffset: 640, opacity: 0 }}
          animate={active ? { strokeDashoffset: [640, 0], opacity: 1 } : { strokeDashoffset: 640, opacity: 0 }}
          transition={active
            ? { strokeDashoffset: { duration: 3.8, repeat: Infinity, ease: "linear", delay: (index % 3) * 0.3 }, opacity: { duration: 0.25 } }
            : { duration: 0.2 }}
        />
      )}
    </svg>
  );
}

function Chapter({ f, index }) {
  const ref = useRef(null);
  const headRef = useRef(null);
  const gridRef = useRef(null);
  const reduce = useReducedMotion();
  const active = useInView(ref, { amount: 0.2 });
  const headInView = useInView(headRef, { once: true, amount: 0.4 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const dir = index % 2 === 0 ? 1 : -1;
  const titleX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-12 * dir, 12 * dir]);
  const shapeY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-22, 22]);
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-2.6%", "2.6%"]);
  const captionX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [10 * dir, -10 * dir]);

  return (
    <section
      ref={ref}
      id={f.id}
      className={`chapter chapter--${f.id}${index % 2 === 1 ? " chapter--reverse" : ""}`}
      aria-labelledby={`${f.id}-name`}
    >
      <div className="wrap chapter__inner">
        <header className="chapter__head" ref={headRef}>
          <span className="chapter__num" aria-hidden="true">{f.n}</span>
          <motion.h3
            className="chapter__name display"
            id={`${f.id}-name`}
            style={{ x: titleX }}
            initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: headInView ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
            transition={{ duration: reduce ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            {f.name}
          </motion.h3>
          <motion.p
            className="chapter__meta"
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: headInView ? 1 : 0, x: headInView ? 0 : 16 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="chapter__sub">{f.subtitle}</span>
            <span className="chapter__family">{f.family}</span>
          </motion.p>
        </header>

        <div className="chapter__grid" ref={gridRef}>
          <div className="chapter__copy">
            <p className="chapter__body">{f.body}</p>
            <div className="chapter__notes">
              <ScentTrace index={index} active={active} />
              <dl className="chapter__pyramid" aria-label={`${f.name} notes`}>
                {f.pyramid.map((note, i) => (
                  <div key={i}>
                    <dt>{["Top", "Heart", "Base"][i]}</dt>
                    <dd>{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <motion.figure
            className="chapter__visual"
            initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: gridInView ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div className="chapter__arch-wrap" style={{ y: shapeY }}>
              <div className="chapter__arch">
                <motion.img
                  src={f.img}
                  alt={`${f.name} fragrance bottle`}
                  width="800"
                  height="1000"
                  loading="lazy"
                  style={{ y: imageY }}
                />
              </div>
            </motion.div>
            <motion.figcaption className="chapter__caption" style={{ x: captionX }}>
              <span>{f.name} fragrance</span>
              <span>Plate {f.n}</span>
            </motion.figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

function Notes() {
  return (
    <div className="fragrances" aria-label="The six fragrances">
      {FRAGRANCES.map((f, index) => (
        <Chapter key={f.id} f={f} index={index} />
      ))}
    </div>
  );
}

export { Notes };
