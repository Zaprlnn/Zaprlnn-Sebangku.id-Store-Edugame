"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import styles from "./FaqSection.module.css";

const faqs = [
  {
    q: "Apa yang membedakan game di sebangku.id dengan platform lainnya?",
    a: "Setiap game di sebangku.id telah dikurasi ketat oleh tim ahli pendidikan dan disesuaikan dengan kurikulum Indonesia. Kami juga menyertakan lesson plan siap pakai untuk setiap game.",
  },
  {
    q: "Siapa saja yang bisa menggunakan sebangku.id?",
    a: "Platform kami dirancang untuk guru, orang tua, dan fasilitator belajar di semua jenjang — PAUD, SD, SMP, hingga SMA. Semua bisa menggunakannya tanpa keahlian teknis khusus.",
  },
  {
    q: "Bagaimana cara mengintegrasikan game ke dalam kurikulum sekolah?",
    a: "Setiap game dilengkapi dengan lesson plan yang sudah diselaraskan dengan Kurikulum Merdeka. Cukup pilih game sesuai mata pelajaran dan jenjang, unduh lesson plan-nya, dan langsung gunakan di kelas.",
  },
  {
    q: "Apakah perlu keahlian teknis untuk menggunakan platform ini?",
    a: "Tidak sama sekali! sebangku.id dirancang ramah pengguna. Anda hanya perlu mendaftar, cari game yang sesuai, dan unduh — semuanya hanya butuh beberapa klik.",
  },
  {
    q: "Bagaimana cara menemukan game yang sesuai usia anak saya?",
    a: "Gunakan filter pencarian berdasarkan jenjang pendidikan (PAUD, SD, SMP, SMA), mata pelajaran, genre, dan durasi bermain. Anda bisa menemukan game yang tepat dalam hitungan detik.",
  },
  {
    q: "Bagaimana cara mulai menggunakan sebangku.id?",
    a: "Cukup kunjungi sebangku.id, daftarkan akun Anda secara gratis, lalu langsung telusuri ratusan katalog game. Atau hubungi kami via WhatsApp untuk panduan personal dari tim kami.",
  },
];

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      className={`${styles.faqItem} ${isOpen ? styles.open : ""}`}
      layout
      initial={false}
    >
      <button
        className={styles.faqBtn}
        onClick={onToggle}
        id={`faq-item-${index}`}
        aria-expanded={isOpen}
      >
        {/* Number badge */}
        <span className={styles.numBadge}>{num}</span>

        {/* Question */}
        <span className={styles.question}>{faq.q}</span>

        {/* Toggle icon */}
        <motion.span
          className={styles.toggleIcon}
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <Plus size={18} />
        </motion.span>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={styles.answerWrap}
          >
            <p className={styles.answer}>{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className={styles.faq} id="faq" ref={ref}>
      <div className="container">
        <div className={styles.inner}>

          {/* ── LEFT PANEL ── */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Badge */}
            <span className={styles.badge}>❓ Pertanyaan Umum</span>

            {/* Heading */}
            <h2 className={styles.heading}>
              Ada yang Ingin{" "}
              <span className={styles.headingBlue}>Anda Tanyakan?</span>
            </h2>

            {/* Description */}
            <p className={styles.desc}>
              Kumpulan pertanyaan yang sering diajukan oleh guru dan orang tua.
              Tidak menemukan jawaban? Hubungi kami langsung.
            </p>


          </motion.div>

          {/* ── RIGHT PANEL — FAQ accordion ── */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {faqs.map((faq, i) => (
              <FaqItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
