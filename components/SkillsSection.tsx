import { skills } from "@/lib/portfolio-data";
import styles from "./SkillsSection.module.scss";

export default function SkillsSection() {
  return (
    <section id='skills' className={styles.skillsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Skills & Technologies</h2>
        <div className={styles.grid}>
          {skills.map((skill) => (
            <div key={skill} className={styles.skillCard}>
              <p className={styles.skillName}>{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
