import { ReactNode } from "react";
import styles from "./SocialLink.module.scss";

interface SocialLinkProps {
  href: string;
  ariaLabel: string;
  icon: ReactNode;
  className?: string;
}

export default function SocialLink({
  href,
  ariaLabel,
  icon,
  className = "",
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className={`${styles.socialLink} ${className}`}
      aria-label={ariaLabel}
    >
      {icon}
    </a>
  );
}