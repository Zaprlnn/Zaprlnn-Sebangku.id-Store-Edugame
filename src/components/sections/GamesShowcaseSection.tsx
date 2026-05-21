"use client";

import { useRef } from "react";
import { Star } from "lucide-react";
import styles from "./GamesShowcaseSection.module.css";

// ── Game data with real images from /public ──────────────────────
// NOTE: file names with spaces are URL-encoded for browser compatibility
const games = [
  {
    name: "Fold-it",
    subject: "Matematika",
    genre: "Puzzle",
    rating: 4.7,
    badge: "SD",
    img: "/fold%20-%20it%201.png",
  },
  {
    name: "Codenames",
    subject: "Bahasa",
    genre: "Word Game",
    rating: 4.9,
    badge: "SMP",
    img: "/Codenames%201.png",
  },
  {
    name: "Lucky Captain",
    subject: "Sains",
    genre: "Travel",
    rating: 4.9,
    badge: "SD",
    img: "/Lucky%20Captain%203.png",
  },
  {
    name: "Forbidden Island",
    subject: "IPA",
    genre: "Adventure",
    rating: 4.8,
    badge: "SMP",
    img: "/Forbidden%20island%201.png",
  },
  {
    name: "Sleepy Castle",
    subject: "Bahasa Inggris",
    genre: "Memory",
    rating: 4.9,
    badge: "SD",
    img: "/Sleppy%20castle%201.png",
  },
  {
    name: "Kepo",
    subject: "Social",
    genre: "Strategy",
    rating: 4.7,
    badge: "SD+",
    img: "/kepo%201.png",
  },
  {
    name: "Detective Charlie",
    subject: "Logika",
    genre: "Mystery",
    rating: 4.8,
    badge: "SD",
    img: "/detective%201.png",
  },
  {
    name: "Linimasa",
    subject: "IPS",
    genre: "Card Game",
    rating: 4.6,
    badge: "SMP",
    img: "/LInimasa%201.png",
  },
  {
    name: "Rüben Rallye",
    subject: "Matematika",
    genre: "Racing",
    rating: 4.7,
    badge: "PAUD",
    img: "/Ruben%20Rallye%201.png",
  },
  {
    name: "World of Yo-Ho",
    subject: "IPA",
    genre: "Fantasy",
    rating: 4.8,
    badge: "SMP",
    img: "/World%20of%20yo%20-%20ho_0%201.png",
  },
  {
    name: "Pandemic Hot Zone",
    subject: "IPA",
    genre: "Co-op",
    rating: 4.9,
    badge: "SMA",
    img: "/pandemic%20hot%20zone%20north%20america%201.png",
  },
  {
    name: "Hexentanz",
    subject: "Logika",
    genre: "Fantasy",
    rating: 4.6,
    badge: "SD",
    img: "/hexentanz%201.png",
  },
];

const genreColors: Record<string, string> = {
  Puzzle:      "#3B82F6",
  "Word Game": "#7C3AED",
  Travel:      "#10B981",
  Adventure:   "#F59E0B",
  Memory:      "#0891B2",
  Strategy:    "#EF4444",
  Mystery:     "#6D28D9",
  "Card Game": "#3B82F6",
  Racing:      "#16A34A",
  Fantasy:     "#DB2777",
  "Co-op":     "#059669",
};

// Duplicate array for seamless infinite loop
const doubled = [...games, ...games];

export default function GamesShowcaseSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className={styles.showcase} id="games-showcase">
      {/* Title */}
      <p className={styles.title}>
        Sebagian pilihan dari{" "}
        <strong className={styles.titleBold}>50+</strong>{" "}
        game yang tersedia
      </p>

      {/* Marquee wrapper */}
      <div className={styles.marqueeOuter}>
        <div className={styles.fadeLeft} />
        <div className={styles.fadeRight} />

        <div className={styles.marqueeTrack} ref={trackRef}>
          {doubled.map((game, i) => (
            <div className={styles.card} key={`${game.name}-${i}`}>
              {/* Real game image */}
              <div className={styles.imgBox}>
                <img
                  src={game.img}
                  alt={game.name}
                  className={styles.gameImg}
                  loading="lazy"
                  draggable={false}
                />
              </div>

              {/* Info */}
              <div className={styles.cardBody}>
                <p className={styles.gameName}>{game.name}</p>
                <p className={styles.gameSubject}>{game.subject}</p>

                <div className={styles.cardFooter}>
                  <span
                    className={styles.genreBadge}
                    style={{ background: genreColors[game.genre] ?? "#3B82F6" }}
                  >
                    {game.genre}
                  </span>
                  <span className={styles.rating}>
                    <Star size={11} fill="#F59E0B" color="#F59E0B" />
                    {game.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
