import { socialLinks } from "@/lib/portfolio-data";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import SocialLink from "./SocialLink";
import styles from "./SocialLinks.module.scss";

interface SocialLinksProps {
  className?: string;
}

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`${styles.socialLinks} ${className}`}>
      <SocialLink
        href={socialLinks.github}
        ariaLabel='GitHub'
        icon={<FaGithub className={styles.icon} />}
      />
      <SocialLink
        href={socialLinks.linkedin}
        ariaLabel='LinkedIn'
        icon={<FaLinkedin className={styles.icon} />}
      />
      <SocialLink
        href={socialLinks.email}
        ariaLabel='Email'
        icon={<MdEmail className={styles.icon} />}
      />
    </div>
  );
}
