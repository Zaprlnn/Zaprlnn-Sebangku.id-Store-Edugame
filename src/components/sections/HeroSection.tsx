"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Trophy, Star } from "lucide-react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="hero">
      {/* Background */}
      <div className={styles.bgDots} />
      <div className={styles.bgBlob1} />
      <div className={styles.bgBlob2} />

      <div className="container">
      <div className={styles.heroInner}>

        {/* ─── LEFT: TEXT CONTENT ─── */}
        <div className={styles.heroContent}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={styles.badge}
          >
            <span className={styles.badgeDot} />
            Platform Game Edukasi #1 di Indonesia
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={styles.headline}
          >
            Ciptakan Suasana{" "}
            <span className={styles.headlineBlue}>Belajar</span>
            <br />
            yang Seru dan Bermakna
            <br />
            dengan Game Edukasi
            <br />
            Terkurasi
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={styles.subHeadline}
          >
            Akses ratusan permainan yang telah divalidasi ahli, lengkap dengan
            lesson plan siap pakai untuk mendukung proses belajar mengajar Anda.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.a
              href="#katalog"
              whileHover={{ scale: 1.05, boxShadow: "0 16px 40px rgba(59,130,246,0.45)" }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className={styles.btnPrimary}
              id="hero-cari-btn"
            >
              <em>Cari edugame disini</em>
            </motion.a>
          </motion.div>
        </div>

        {/* ─── RIGHT: GLOSSY GLASS IMAGE ─── */}
        <motion.div
          className={styles.mockupWrap}
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Blue gradient glow behind image */}
          <div className={styles.glowBehind} />

          {/* Glass image frame */}
          <motion.div
            className={styles.glassFrame}
            whileHover={{ scale: 1.012, y: -4 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            <img
              src="/hero-board-games.png"
              alt="Koleksi Board Game Edukasi"
              className={styles.heroImg}
            />
            {/* Top glossy shine */}
            <div className={styles.glassShine} />
          </motion.div>

          {/* Badge: 50+ Game Terkurasi – middle left */}
          <motion.div
            className={`${styles.floatBadge} ${styles.badgeLeft}`}
            initial={{ opacity: 0, x: -28, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.75, type: "spring", stiffness: 240, damping: 18 }}
          >
            <div className={styles.badgeIcon} style={{ background: "rgba(254,243,199,0.9)" }}>
              <Trophy size={18} color="#F59E0B" />
            </div>
            <div>
              <p className={styles.badgeNum}>50+</p>
              <p className={styles.badgeLbl}>Game Terkurasi</p>
            </div>
          </motion.div>

          {/* Badge: Tervalidasi Ahli – top right */}
          <motion.div
            className={`${styles.floatBadge} ${styles.badgeTopRight}`}
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 240, damping: 18 }}
          >
            <CheckCircle size={16} color="#10B981" />
            <span className={styles.badgeGreen}>Tervalidasi Ahli</span>
          </motion.div>

          {/* Badge: 4.9/5 Rating – bottom right */}
          <motion.div
            className={`${styles.floatBadge} ${styles.badgeBottomRight}`}
            initial={{ opacity: 0, x: 28, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 1.05, type: "spring", stiffness: 240, damping: 18 }}
          >
            <div className={styles.badgeIcon} style={{ background: "rgba(254,249,195,0.9)" }}>
              <Star size={18} color="#F59E0B" fill="#F59E0B" />
            </div>
            <div>
              <p className={styles.badgeNum}>4.9/5</p>
              <p className={styles.badgeLbl}>Rating Pengguna</p>
            </div>
          </motion.div>
        </motion.div>

      </div>
      </div>
    </section>
  );
}
