"use client";

import { motion } from "framer-motion";
import styles from "./CtaBannerSection.module.css";

export default function CtaBannerSection() {
  return (
    <section className={styles.section} id="cta-banner">
      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Party emoji */}
          <motion.div
            className={styles.emoji}
            animate={{ rotate: [0, -10, 10, -6, 6, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3 }}
          >
            🎉
          </motion.div>

          <h2 className={styles.heading}>
            Siap mencoba? Mulai sekarang — gratis!
          </h2>

          <p className={styles.sub}>
            Konsultasikan kebutuhan pembelajaran Anda bersama tim kami via WhatsApp.
          </p>

          <motion.a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btn}
            id="cta-banner-wa-btn"
            whileHover={{ scale: 1.05, boxShadow: "0 12px 32px rgba(59,130,246,0.35)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
          >
            <span className={styles.btnIcon}>
              {/* WhatsApp SVG icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.523 5.852L.057 23.571a.5.5 0 0 0 .611.61l5.79-1.452A11.942 11.942 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.368l-.358-.212-3.724.933.97-3.633-.235-.374A9.82 9.82 0 0 1 2.182 12C2.182 6.574 6.574 2.182 12 2.182S21.818 6.574 21.818 12 17.426 21.818 12 21.818z"/>
              </svg>
            </span>
            Mulai Sekarang via WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
