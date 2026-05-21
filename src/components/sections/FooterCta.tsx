"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./FooterCta.module.css";

export default function FooterCta() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className={styles.section} id="footer-cta" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative circles */}
          <div className={styles.circleLeft} />
          <div className={styles.circleRight} />

          {/* Center content */}
          <div className={styles.content}>
            <motion.h2
              className={styles.heading}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.55 }}
            >
              Siap Transformasi Cara<br />
              Belajar Jadi Lebih Seru?
            </motion.h2>

            <motion.p
              className={styles.desc}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Temukan berbagai game edukasi interaktif yang dirancang sesuai
              usia dan kebutuhan belajar anak untuk menciptakan pengalaman
              belajar yang lebih seru, efektif, dan menyenangkan.
            </motion.p>

            <motion.a
              href="/store"
              className={styles.btnPrimary}
              id="footer-cta-store-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.38, duration: 0.45 }}
              whileHover={{ scale: 1.05, boxShadow: "0 8px 28px rgba(255,255,255,0.3)" }}
              whileTap={{ scale: 0.97 }}
            >
              Cari Edugame Disini
            </motion.a>
          </div>

          {/* Bottom dots */}
          <div className={styles.dots}>
            <span className={styles.dot} />
            <span className={`${styles.dot} ${styles.dotActive}`} />
            <span className={styles.dot} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
