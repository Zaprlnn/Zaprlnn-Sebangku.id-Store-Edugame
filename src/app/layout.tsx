import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sebangku.id – Game Edukasi Terkurasi untuk Belajar Seru",
  description:
    "Akses ratusan permainan edukatif yang telah divalidasi ahli, lengkap dengan lesson plan siap pakai untuk mendukung proses belajar mengajar Anda.",
  keywords: "game edukasi, belajar seru, lesson plan, sebangku, edukasi anak",
  openGraph: {
    title: "Sebangku.id – Game Edukasi Terkurasi",
    description: "Ciptakan suasana belajar yang seru dan bermakna bersama Sebangku.id.",
    url: "https://sebangku.id",
    siteName: "Sebangku.id",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ overflowX: 'hidden' }}>{children}</body>
    </html>
  );
}
