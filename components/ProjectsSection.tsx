import { projects } from "@/lib/portfolio-data";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import styles from "./ProjectsSection.module.scss";

export default function ProjectsSection() {
  return (
    <section id='projects' className={styles.projectsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Featured Projects</h2>
        <div className={styles.grid}>
          {projects.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
              <div className={styles.techTags}>
                {project.technologies.map((tech) => (
                  <span key={tech} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className={styles.projectLinks}>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={styles.projectLink}
                  >
                    <FaGithub className={styles.linkIcon} />
                    Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className={styles.projectLink}
                  >
                    <FiExternalLink className={styles.linkIcon} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
