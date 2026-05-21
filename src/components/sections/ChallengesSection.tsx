"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./ChallengesSection.module.css";

const challenges = [
  {
    img: "/challenge-time.png",
    imgAlt: "Guru kelelahan mencari media belajar",
    title: "Boros Waktu Berjam-jam",
    desc: "Banyak guru dan orang tua menghabiskan waktu berjam-jam hanya untuk mencari media belajar interaktif yang sesuai kurikulum dan aman bagi anak.",
    tip: "Cari berdasarkan mata pelajaran dan jenjang di sebangku.id — hemat waktu hingga 80%.",
  },
  {
    img: "/challenge-lesson.png",
    imgAlt: "Guru bingung merancang pembelajaran",
    title: "Bingung Merancang Pembelajaran",
    desc: "Menyusun rencana pembelajaran yang menarik sekaligus terstruktur bukanlah hal mudah — apalagi ditambah tuntutan kurikulum yang terus berkembang.",
    tip: "Gunakan lesson plan siap pakai kami yang sudah diselaraskan dengan standar kurikulum.",
  },
  {
    img: "/challenge-game.png",
    imgAlt: "Game tanpa nilai edukasi",
    title: "Game Tanpa Nilai Edukasi",
    desc: "Banyak game tersedia di pasaran, namun tidak semua memiliki nilai edukasi yang telah terbukti dan divalidasi oleh para ahli pendidikan Indonesia.",
    tip: "Semua game di sebangku.id sudah melalui kurasi ketat oleh tim ahli kami.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function ChallengesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className={styles.challenges} id="challenges">
      <div className="container">

        {/* ── HEADER ── */}
        <motion.div
          ref={ref}
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className={styles.badge}>😅 Anda Tidak Sendirian</span>

          <h2 className={styles.title}>
            Tantangan yang{" "}
            <span className={styles.titleUnderline}>Sering Dihadapi</span>
          </h2>

          <p className={styles.subtitle}>
            Banyak tenaga pendidik dan orang tua menghadapi hambatan yang sama.
            Kami memahaminya — dan siap membantu.
          </p>
        </motion.div>

        {/* ── CARDS ── */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {challenges.map((c, i) => (
            <motion.div
              key={i}
              className={styles.card}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(59,130,246,0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
            >
              {/* Blue top accent bar */}
              <div className={styles.accentBar} />

              {/* Small circular avatar image */}
              <div className={styles.avatarWrap}>
                <img
                  src={c.img}
                  alt={c.imgAlt}
                  className={styles.avatarImg}
                />
              </div>

              {/* Title */}
              <h3 className={styles.cardTitle}>{c.title}</h3>

              {/* Description */}
              <p className={styles.cardDesc}>{c.desc}</p>

              {/* Tips box */}
              <div className={styles.tipBox}>
                <p className={styles.tipText}>
                  <strong>Tips:</strong> {c.tip}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
