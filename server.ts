import express, { Request, Response } from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Email configuration - update these with your actual email service
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

// Email templates and recipients mapping
const recipientEmails: Record<string, string> = {
  ewami: "ewami@example.com",
  deborah: "deborah@example.com",
  simi: "simi@example.com",
  adejoke: "adejoke@example.com",
  darasimi: "darasimi@example.com",
};

app.post("/api/send-email", async (req: Request, res: Response) => {
  try {
    const { email, nickname, answer } = req.body;

    // Verify the email is in our allowed list
    if (!Object.values(recipientEmails).includes(email)) {
      return res.status(400).json({ error: "Invalid recipient" });
    }

    const subject = `Valentine's Response from ${nickname}`;
    const message =
      answer === "ofcourse"
        ? `${nickname} said "Of course"! 🎉`
        : `${nickname} said "Yes"! 💕`;

    const htmlContent = `
      <h2>Valentine's Response!</h2>
      <p><strong>${nickname}</strong> responded to your Valentine's request:</p>
      <p style="font-size: 1.2em; color: #e11d48;"><strong>${message}</strong></p>
      <p style="color: #6b7280; font-size: 0.9em;">Sent on ${new Date().toLocaleString()}</p>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: subject,
      html: htmlContent,
    });

    res.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({
      error: "Failed to send email",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
