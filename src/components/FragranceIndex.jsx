import { motion, useReducedMotion } from "framer-motion";

import { FRAGRANCES } from "../data/fragrances";

function FragranceIndex() {
  const reduce = useReducedMotion();
  return (
    <motion.nav
      className="index"
      id="fragrances"
      aria-label="Fragrance index"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {FRAGRANCES.map((f) => (
        <motion.a
          key={f.id}
          href={`#${f.id}`}
          className={`index__item theme-${f.id}`}
          variants={{
            hidden: { clipPath: reduce ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" },
            show: {
              clipPath: "inset(0% 0 0 0)",
              transition: { duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          <span className="index__num">{f.n}</span>
          <span className="index__name">{f.name}</span>
          <span className="index__family">{f.family}</span>
        </motion.a>
      ))}
    </motion.nav>
  );
}

export { FragranceIndex };
