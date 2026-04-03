import ContactForm from "@/components/ContactForm";
import styles from "./ContactSection.module.scss";

export default function ContactSection() {
  return (
    <section id='contact' className={styles.contactSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>Get In Touch</h2>
        <p className={styles.description}>
          Have a question or want to work together? Feel free to reach out!
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
