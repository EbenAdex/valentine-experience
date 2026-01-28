import { useState } from "react";
import { recipients } from "../data/recipients";

type Props = {
  onValid: (key: string) => void;
};

export default function NameGate({ onValid }: Props) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const key = input.trim().toLowerCase();

    if (recipients[key]) {
      onValid(key);
    } else {
      setError("Nothing found. Check the name again.");
    }
  };

  return (
    <section className="gate fade-in">
      <div className="gate-card">
        <h2>Enter your name</h2>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Your name"
        />

        <button onClick={handleSubmit}>Continue</button>

        {error && <p className="gate-error">{error}</p>}
      </div>
    </section>
  );
}
