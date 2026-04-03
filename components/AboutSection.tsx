import { personalInfo } from "@/lib/portfolio-data";
import styles from "./AboutSection.module.scss";
import { FaSnowman } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section id='about' className={styles.aboutSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>About Me</h2>
        <div className={styles.content}>
          <p className={styles.paragraph}>{personalInfo.bio}</p>
          <p className={`${styles.paragraph} ${styles.preformatted}`}>
            {personalInfo.description}
          </p>
          <div className={styles.strengthsContainer}>
            <h3 className={styles.strengthsTitle}>Core Strengths:</h3>
            <ul className={styles.strengthsList}>
              {personalInfo.coreStrengths.map((strength, index) => (
                <li key={index} className={styles.strengthItem}>
                  <span className={styles.strengthIcon}>
                    <FaSnowman />
                  </span>
                  <span className={styles.strengthText}>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
