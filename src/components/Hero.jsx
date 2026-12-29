import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Stagger, StaggerItem } from "./primitives";

const HERO_IMG = "/images/finished-flacon.jpg";

function parisTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

function Hero() {
  const [time, setTime] = useState("");
  const heroRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 84]);
  const discY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 180]);

  useEffect(() => {
    const tick = () => setTime(parisTime());
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="wrap">
        <div className="hero__topline">
          <span>A house of perfume</span>
          <span className="hero__clock">{time ? `Paris, ${time}` : "Paris"}</span>
        </div>

        <div className="hero__stage">
          <motion.div
            className="hero__disc"
            aria-hidden="true"
            initial={reduce ? false : { scale: 0.68, rotate: -22, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: discY }}
          >
            <span className="hero__orbit" aria-hidden="true">
              <svg viewBox="0 0 100 100" focusable="false">
                <circle className="hero__orbit-track" cx="50" cy="50" r="49" />
                <circle className="hero__orbit-arc" cx="50" cy="50" r="49" pathLength="100" />
              </svg>
            </span>
            <div className="hero__disc-inner">
              <img
                src={HERO_IMG}
                alt=""
                width="1600"
                height="2000"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </motion.div>
          <motion.h1 className="hero__title display" style={{ y: titleY }}>NOCTIS</motion.h1>
        </div>

        <Stagger className="hero__bottom" gap={0.08}>
          <StaggerItem>
            <p className="hero__lede">A Parisian perfume house composing fragrance after dark.</p>
          </StaggerItem>
          <StaggerItem>
            <div className="hero__action">
              <p className="hero__body">
                Six chapters of scent, made quietly, by hand, in a converted
                printworks above the Seine.
              </p>
              <a className="cta" href="mailto:archive@noctis.paris">Write to the atelier</a>
            </div>
          </StaggerItem>
          <StaggerItem className="hero__meta-item">
            <ul className="hero__meta">
              <li>Six fragrances</li>
              <li>Refilled, never resold</li>
              <li>Paris, France</li>
            </ul>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}

export { Hero };
