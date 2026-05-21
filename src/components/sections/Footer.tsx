"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.inner}>
        <div className="container">

          {/* ── TOP: 3 Columns ── */}
          <div className={styles.top}>

            {/* Brand column */}
            <div className={styles.brand}>
              <a href="#" className={styles.logo}>
                <img
                  src="/logo.png"
                  alt="Sebangku Edugame Store"
                  className={styles.logoImg}
                />
                <span className={styles.logoText}>
                  sebangku<span className={styles.logoDot}>.id</span>
                </span>
              </a>
              <p className={styles.brandDesc}>
                Transformasi Pembelajaran Melalui Media Kreatif. Kami menghadirkan
                ekosistem media edukasi interaktif untuk meningkatkan kompetensi
                SDM institusi Anda.
              </p>
            </div>

            {/* Layanan */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>LAYANAN</h4>
              <ul className={styles.colList}>
                {[
                  { label: "The Problem", href: "#challenges" },
                  { label: "The Solution", href: "#features" },
                  { label: "Testimonies", href: "#stats" },
                  { label: "How It Works", href: "#how-to-use" },
                  { label: "FAQ", href: "#faq" },
                  { label: "Closing Call to Action", href: "#footer-cta" },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className={styles.colLink}>
                      <span className={styles.bullet}>•</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hubungi Kami */}
            <div className={styles.col}>
              <h4 className={styles.colTitle}>HUBUNGI KAMI</h4>
              <ul className={styles.contactList}>
                <li className={styles.contactItem}>
                  <Mail size={14} className={styles.contactIcon} />
                  <a href="mailto:sebangku.games@gmail.com" className={styles.contactLink}>
                    sebangku.games@gmail.com
                  </a>
                </li>
                <li className={styles.contactItem}>
                  <Phone size={14} className={styles.contactIcon} />
                  <a href="tel:+6282136239289" className={styles.contactLink}>
                    +62-8213-6239-289
                  </a>
                </li>
                <li className={styles.contactItem}>
                  <MapPin size={14} className={styles.contactIcon} />
                  <span className={styles.contactLink}>Yogyakarta, DIY</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* ── BOTTOM: copyright bar ── */}
        <div className={styles.bottom}>
          <div className="container">
            <p className={styles.copyright}>
              © 2026 PT Sebangku. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
