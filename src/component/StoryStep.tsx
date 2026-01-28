import Button from "./Button";
import type { Recipient } from "../data/recipients";

type Props = {
  step: number;
  onNext: () => void;
  recipient: Recipient;
};

export default function StoryStep({ step, onNext, recipient }: Props) {
  const currentStep = recipient.story[step - 1];

  if (!currentStep) return null;

  return (
    <section className="story fade-in">
      <div className="story-card">
        <h2 className="story-title">{currentStep.title}</h2>

        <p className="story-text">{currentStep.text}</p>

        <Button label="Next" onClick={onNext} />
      </div>
    </section>
  );
}
