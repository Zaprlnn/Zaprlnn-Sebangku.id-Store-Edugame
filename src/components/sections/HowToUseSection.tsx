"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import styles from "./HowToUseSection.module.css";

const steps = [
  {
    number: 1,
    image: "/howto/step1.png",
    title: "PILIH PERMAINAN",
    desc: "Cari dan pilih game edukasi sesuai jenjang pendidikan dan kebutuhan belajar anak.",
    color: "#3B82F6",
  },
  {
    number: 2,
    image: "/howto/step2.png",
    title: "UNDUH PERMAINAN",
    desc: "Unduh game beserta lesson plan dan panduan pendukung yang siap digunakan.",
    color: "#3B82F6",
  },
  {
    number: 3,
    image: "/howto/step3.png",
    title: "MAINKAN",
    desc: "Gunakan game dalam proses belajar agar lebih interaktif, menyenangkan, dan mudah dipahami.",
    color: "#3B82F6",
  },
];

export default function HowToUseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className={`section ${styles.howTo}`} id="how-to-use" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge">Mudah &amp; Cepat</span>
          <h2 className="section-title">
            Cara Menggunakan{" "}
            <span className="gradient-text">sebangku.id</span>
          </h2>
          <p className="section-subtitle">
            Hanya 3 langkah sederhana — tidak butuh keahlian teknis,
            langsung bisa digunakan siapa saja.
          </p>
        </motion.div>

        {/* Cards */}
        <div className={styles.stepsRow}>
          {steps.map((step, i) => (
            <div key={i} className={styles.stepWrapper}>
              {/* Card */}
              <motion.div
                className={styles.stepCard}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.55, type: "spring" }}
                whileHover={{ y: -8, boxShadow: "0 20px 56px rgba(59,130,246,0.13)", transition: { duration: 0.25 } }}
              >
                {/* Circular image with number badge */}
                <div className={styles.imageWrap}>
                  <motion.div
                    className={styles.avatarCircle}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.35 + i * 0.15, type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={88}
                      height={88}
                      className={styles.stepImg}
                    />
                    {/* Number badge */}
                    <motion.div
                      className={styles.numberBadge}
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 400 }}
                    >
                      {step.number}
                    </motion.div>
                  </motion.div>

                  {/* Step label */}
                  <motion.span
                    className={styles.stepLabel}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.15 }}
                  >
                    Langkah {step.number}
                  </motion.span>
                </div>

                {/* Content */}
                <div className={styles.cardContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </motion.div>

              {/* Dashed connector (between cards) */}
              {i < steps.length - 1 && (
                <motion.div
                  className={styles.connector}
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={inView ? { opacity: 1, scaleX: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.15, duration: 0.5, ease: "easeOut" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
