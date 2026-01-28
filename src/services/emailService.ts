import emailjs from "@emailjs/browser";
import { recipients } from "../data/recipients";

// Initialize EmailJS (replace with your public key from emailjs.com)
const EMAILJS_PUBLIC_KEY = "MM6p8KA2Pwk1dL_Bg";
const EMAILJS_SERVICE_ID = "service_gh6sk2g";
const EMAILJS_TEMPLATE_ID = "template_wqj2grb";

// Initialize once
emailjs.init(EMAILJS_PUBLIC_KEY);

export async function sendResponse(
  recipientKey: string,
  answer: "yes" | "ofcourse"
) {
  const recipient = recipients[recipientKey];

  if (!recipient) {
    throw new Error("Recipient not found");
  }

  try {
    const message =
      answer === "ofcourse"
        ? `${recipient.nickname} said "Of course"! 🎉`
        : `${recipient.nickname} said "Yes"! 💕`;

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: recipient.email,
      nickname: recipient.nickname,
      message: message,
      answer: answer,
      timestamp: new Date().toLocaleString(),
    });

    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Email send error:", error);
    throw error;
  }
}
