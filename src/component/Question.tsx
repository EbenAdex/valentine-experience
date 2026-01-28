import { useState } from "react";
import { sendResponse } from "../services/emailService";

type Props = {
  onAnswer: (answer: "yes" | "ofcourse") => void;
  recipientKey: string;
};

export default function Question({ onAnswer, recipientKey }: Props) {
  const [loading, setLoading] = useState(false);

  const handleAnswer = async (answer: "yes" | "ofcourse") => {
    setLoading(true);
    try {
      await sendResponse(recipientKey, answer);
      onAnswer(answer);
    } catch (error) {
      console.error("Failed to send response:", error);
      alert("There was an error sending your response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="question fade-in">
      <div className="question-card">
        <p className="question-intro">So, here’s my question…</p>

        <h1 className="question-text">
          Will you be my Valentine?
        </h1>

        <div className="question-actions">
          <button onClick={() => handleAnswer("yes")} disabled={loading}>
            {loading ? "Sending..." : "Yes"}
          </button>
          <button onClick={() => handleAnswer("ofcourse")} disabled={loading}>
            {loading ? "Sending..." : "Of course"}
          </button>
        </div>
      </div>
    </section>
  );
}