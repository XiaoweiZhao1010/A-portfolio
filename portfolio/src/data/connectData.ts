/**
 * Centralized contact/connect configuration.
 * Form submission data (name, email, message) is sent via the /api/contact route,
 * which emails you based on NOTIFY_EMAIL below.
 */

export const socialLinks = [
  { href: "https://www.linkedin.com/in/xiaowei-zhao-0aa97b1bb/", label: "LinkedIn" },
  { href: "mailto:zhaoxiaoweiiiii@gmail.com?subject=Hello%20Xiaowei&body=I%20love%20your%20website!", label: "Email" },
  { href: "https://github.com/xiaoweizhao1010", label: "GitHub" },
] as const;

/**
 * Email to receive form submission notifications.
 * Set NOTIFY_EMAIL in .env.local (or RESEND_FROM for the sender).
 */

/** Form field definitions for the Get in Touch form. */
export const contactFormFields = [
  { name: "name", label: "Your Name", type: "text" as const, placeholder: "John Doe" },
  { name: "email", label: "Your Email", type: "email" as const, placeholder: "you@example.com" },
  { name: "message", label: "Your Message", type: "textarea" as const, placeholder: "Write your message here..." },
] as const;

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};
