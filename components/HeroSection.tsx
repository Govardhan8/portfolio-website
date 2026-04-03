import { personalInfo } from "@/lib/portfolio-data";
import { MdDownload } from "react-icons/md";
import SocialLinks from "./SocialLinks";
import styles from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <a
          href='/resume.pdf'
          download='resume.pdf'
          className={styles.downloadButton}
        >
          <MdDownload className={styles.downloadIcon} />
          <span className={styles.downloadTextFull}>Download Resume</span>
          <span className={styles.downloadTextShort}>Resume</span>
        </a>

        <div className={styles.content}>
          <h1 className={styles.title}>{personalInfo.name}</h1>

          <p className={styles.subtitle}>{personalInfo.title}</p>

          <p className={styles.bio}>{personalInfo.bio}</p>

          <div className={styles.socialLinksContainer}>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
