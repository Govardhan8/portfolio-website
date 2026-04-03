import { personalInfo } from "@/lib/portfolio-data";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>
          © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js
          and SCSS.
        </p>
      </div>
    </footer>
  );
}
