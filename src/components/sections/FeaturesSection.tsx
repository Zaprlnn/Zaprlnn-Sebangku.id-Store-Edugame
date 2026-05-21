"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./FeaturesSection.module.css";

const features = [
  {
    pill: "500+ Game",
    img: "/feature-catalog.png",
    imgAlt: "Koleksi board game edukasi",
    title: "Katalog Game Terkurasi",
    desc: "Lebih dari 50 game yang telah diseleksi ketat oleh ahli pendidikan. Aman, berkualitas, dan relevan untuk semua jenjang dari PAUD hingga SMA.",
  },
  {
    pill: "Hemat Waktu",
    img: "/feature-lesson.png",
    imgAlt: "Rak game edukasi lengkap",
    title: "Lesson Plan Siap Pakai",
    desc: "Setiap game hadir dengan panduan pembelajaran lengkap — dari tujuan belajar, langkah pelaksanaan, hingga evaluasi. Tinggal gunakan, tidak perlu membuat dari nol.",
  },
  {
    pill: "Semua Jenjang",
    img: "/feature-flexible.png",
    imgAlt: "Guru dan siswa bermain board game bersama",
    title: "Fleksibel untuk Semua",
    desc: "Baik digunakan di kelas oleh guru maupun di rumah oleh orang tua. Platform kami dirancang ramah pengguna tanpa perlu keahlian teknis.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className={styles.features} id="features">
      <div className="container">

        {/* ── HEADER ── */}
        <motion.div
          ref={ref}
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.badge}>💡 Solusi Lengkap</span>

          <h2 className={styles.title}>
            Semua yang Anda Butuhkan{" "}
            <span className={styles.titleBlue}>Ada di Sini</span>
          </h2>

          <p className={styles.subtitle}>
            Satu platform yang menjawab seluruh kebutuhan pembelajaran interaktif
            Anda — dari pencarian hingga implementasi.
          </p>
        </motion.div>

        {/* ── CARDS ── */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(0,0,0,0.1)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              {/* ── Image with floating pill badge ── */}
              <div className={styles.imgWrap}>
                <img
                  src={f.img}
                  alt={f.imgAlt}
                  className={styles.cardImg}
                />
                {/* Floating pill badge overlaid on image */}
                <span className={styles.cardPill}>{f.pill}</span>
              </div>

              {/* ── Card body ── */}
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <p className={styles.cardDesc}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
