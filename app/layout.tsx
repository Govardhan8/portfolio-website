import type { Metadata } from "next";
import { Playwrite_IE, Poppins } from "next/font/google";
import "./globals.css";
import styles from "./layout.module.scss";

const playwriteIreland = Playwrite_IE({
  variable: "--font-playwrite-ireland",
  weight: ["400"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio website",
  description: "Govardhan React Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${playwriteIreland.variable} ${poppins.variable} ${styles.html}`}
    >
      <body className={styles.body}>{children}</body>
    </html>
  );
}
