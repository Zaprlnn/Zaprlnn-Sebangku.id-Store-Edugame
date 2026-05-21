"use client";

import { useRef, useState } from "react";
import { motion, useInView, useMotionValue } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import styles from "./StatsSection.module.css";

const stats = [
  { value: "10.000+", label: "Guru Aktif", emoji: "👩‍🏫" },
  { value: "500+", label: "Game Edukasi", emoji: "🎮" },
  { value: "150+", label: "Lesson Plan", emoji: "📚" },
  { value: "50+", label: "Mitra Sekolah", emoji: "🏫" },
];

const testimonials = [
  {
    name: "Ibu Siti Rahayu",
    role: "Guru SD Negeri 1 Bandung",
    avatar: "/avatars/ibu-siti.png",
    rating: 5,
    text: "Sejak menggunakan Sebangku.id, murid-murid saya jadi jauh lebih antusias dalam belajar. Game matematikanya sangat interaktif dan lesson plan-nya langsung bisa saya pakai tanpa perlu edit banyak!",
    school: "SD Negeri 1 Bandung",
    accentColor: "#3B82F6",
  },
  {
    name: "Pak Budi Santoso",
    role: "Guru SMP Islam Terpadu",
    avatar: "/avatars/pak-budi.png",
    rating: 5,
    text: "Platform ini luar biasa! Saya bisa menghemat 3-4 jam per minggu yang biasanya saya habiskan untuk menyiapkan bahan ajar. Kontennya juga sudah sesuai Kurikulum Merdeka.",
    school: "SMP Islam Terpadu Jakarta",
    accentColor: "#06B6D4",
  },
  {
    name: "Bu Dewi Kusuma",
    role: "Koordinator Akademik",
    avatar: "/avatars/bu-dewi.png",
    rating: 5,
    text: "Sebangku.id membantu sekolah kami meningkatkan engagement siswa secara signifikan. Nilai rata-rata ujian naik 15% setelah kami integrasikan game edukasi dalam kurikulum.",
    school: "SD Swasta Tunas Bangsa",
    accentColor: "#8B5CF6",
  },
  {
    name: "Pak Ahmad Fauzi",
    role: "Guru Matematika SMA",
    avatar: "/avatars/pak-ahmad.png",
    rating: 5,
    text: "Awalnya saya skeptis soal game edukasi untuk SMA. Ternyata game-nya sangat relevan dan menantang! Siswa saya sekarang berlomba-lomba menyelesaikan level yang lebih tinggi.",
    school: "SMA Negeri 3 Surabaya",
    accentColor: "#F59E0B",
  },
  {
    name: "Ibu Ratna Sari",
    role: "Kepala Sekolah",
    avatar: "/avatars/ibu-ratna.png",
    rating: 5,
    text: "Investasi terbaik yang pernah sekolah kami lakukan. ROI-nya terasa langsung dari meningkatnya partisipasi siswa dan kepuasan orang tua. Sangat recommended!",
    school: "SD Plus Cendekia Bogor",
    accentColor: "#EC4899",
  },
  {
    name: "Pak Rizal Mahendra",
    role: "Guru IPA Kelas 5",
    avatar: "/avatars/pak-rizal.png",
    rating: 5,
    text: "Sains Explorer adalah favorit anak-anak di kelas saya! Mereka bisa belajar konsep sains yang rumit sambil bermain. Hasilnya luar biasa di ujian akhir semester.",
    school: "MI Darussalam Malang",
    accentColor: "#10B981",
  },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const trackRef = useRef<HTMLDivElement>(null);

  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragX = useMotionValue(0);

  const cardWidth = 360;
  const gap = 24;
  const visibleCards = 3;
  const maxIndex = testimonials.length - visibleCards;

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, maxIndex));
    setCurrent(clamped);
  };

  const handleDragEnd = (_: any, info: { offset: { x: number } }) => {
    const threshold = 80;
    if (info.offset.x < -threshold) goTo(current + 1);
    else if (info.offset.x > threshold) goTo(current - 1);
    setDragging(false);
  };

  return (
    <section className={`section ${styles.stats}`} id="stats" ref={ref}>
      <div className="container">

        {/* Heading */}
        <motion.div
          className={`text-center ${styles.heading}`}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className="section-badge">
            <Star size={13} fill="currentColor" />
            Testimoni
          </span>
          <h2 className="section-title">
            Kata Mereka tentang{" "}
            <span className="gradient-text">sebangku.id</span>
          </h2>
          <p className="section-subtitle">
            Ribuan pendidik telah merasakan manfaat nyata Sebangku.id dalam
            proses belajar mengajar mereka setiap hari.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className={styles.carouselWrap}
        >
          {/* Drag hint */}
          <motion.div
            className={styles.dragHint}
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
          >
            <motion.span
              animate={{ x: [0, -8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              👈
            </motion.span>
            <span>Geser kartu untuk melihat lebih banyak</span>
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              👉
            </motion.span>
          </motion.div>

          <div className={styles.carouselOuter} ref={trackRef}>
            <motion.div
              className={styles.carouselTrack}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragStart={() => setDragging(true)}
              onDragEnd={handleDragEnd}
              animate={{ x: -(current * (cardWidth + gap)) }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              style={{ cursor: dragging ? "grabbing" : "grab" }}
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  className={styles.card}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5, type: "spring" }}
                  whileHover={!dragging ? {
                    y: -10,
                    boxShadow: `0 24px 64px ${t.accentColor}28`,
                    transition: { duration: 0.25 },
                  } : {}}
                  whileTap={{ scale: 0.98 }}
                  style={{ "--card-accent": t.accentColor } as React.CSSProperties}
                >
                  {/* Accent top bar */}
                  <div className={styles.cardAccentBar} style={{ background: t.accentColor }} />

                  <Quote size={24} className={styles.quoteIcon} style={{ color: t.accentColor }} />

                  {/* Rating */}
                  <div className={styles.ratingRow}>
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <motion.span
                        key={si}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={inView ? { scale: 1, rotate: 0 } : {}}
                        transition={{ delay: 0.8 + i * 0.1 + si * 0.05, type: "spring", stiffness: 400 }}
                      >
                        <Star size={14} fill="#F59E0B" color="#F59E0B" />
                      </motion.span>
                    ))}
                  </div>

                  <p className={styles.testimonialText}>"{t.text}"</p>

                  <div className={styles.authorRow}>
                    {/* Circular profile photo */}
                    <div className={styles.authorAvatarWrap} style={{ borderColor: t.accentColor }}>
                      <motion.div
                        className={styles.avatarRing}
                        style={{ borderColor: t.accentColor }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      />
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={52}
                        height={52}
                        className={styles.authorAvatarImg}
                      />
                    </div>
                    <div>
                      <p className={styles.authorName}>{t.name}</p>
                      <p className={styles.authorRole} style={{ color: t.accentColor }}>{t.role}</p>
                      <p className={styles.authorSchool}>{t.school}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <motion.button
              className={`${styles.controlBtn} ${current === 0 ? styles.disabled : ""}`}
              onClick={() => goTo(current - 1)}
              disabled={current === 0}
              whileHover={current > 0 ? { scale: 1.1 } : {}}
              whileTap={current > 0 ? { scale: 0.9 } : {}}
              id="testimonial-prev"
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Dots */}
            <div className={styles.dots}>
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <motion.button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.activeDot : ""}`}
                  onClick={() => goTo(i)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  animate={i === current ? { width: 24, background: "#3B82F6" } : { width: 8, background: "#CBD5E1" }}
                  transition={{ duration: 0.25 }}
                  id={`testimonial-dot-${i}`}
                />
              ))}
            </div>

            <motion.button
              className={`${styles.controlBtn} ${current === maxIndex ? styles.disabled : ""}`}
              onClick={() => goTo(current + 1)}
              disabled={current === maxIndex}
              whileHover={current < maxIndex ? { scale: 1.1 } : {}}
              whileTap={current < maxIndex ? { scale: 0.9 } : {}}
              id="testimonial-next"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
