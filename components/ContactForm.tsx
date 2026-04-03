"use client";
import { IoMdSend } from "react-icons/io";
import FormField from "./FormField";
import { useState, FormEvent } from "react";
import styles from "./ContactForm.module.scss";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_TEMPLATE_ID || "",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          title: formData.name,
          time: new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        process.env.NEXT_PUBLIC_PUBLIC_KEY || "",
      );

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <FormField
        id='name'
        name='name'
        label='Name'
        type='text'
        value={formData.name}
        onChange={handleChange}
      />
      <FormField
        id='email'
        name='email'
        label='Email'
        type='email'
        value={formData.email}
        onChange={handleChange}
      />
      <FormField
        id='message'
        name='message'
        label='Message'
        as='textarea'
        rows={6}
        value={formData.message}
        onChange={handleChange}
      />
      <button
        type='submit'
        disabled={status === "sending"}
        className={styles.submitButton}
      >
        <IoMdSend className={styles.submitIcon} />
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className={styles.successMessage}>
          <span className={styles.messageIcon}>✓</span> Message sent
          successfully!
        </p>
      )}

      {status === "error" && (
        <p className={styles.errorMessage}>
          <span className={styles.messageIcon}>✗</span> Failed to send message.
          Please try again.
        </p>
      )}
    </form>
  );
}
