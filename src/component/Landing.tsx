import Button from "./Button";
import type { Recipient } from "../data/recipients";

type Props = {
  onNext: () => void;
  recipient: Recipient;
};

export default function Landing({ onNext, recipient }: Props) {
  const { nickname, insideJoke } = recipient;

  return (
    <section className="landing fade-in">
      <div className="landing-card">
        <p className="landing-greeting">Hey {nickname},</p>

        <p className="landing-text">
          You know how you always say
          <span className="highlight"> “{insideJoke}”</span>?
        </p>

        <p className="landing-subtext">
          I made something small for you.
        </p>

        <Button label="Continue" onClick={onNext} />
      </div>
    </section>
  );
}
