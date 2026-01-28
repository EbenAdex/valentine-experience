import { useState } from "react";
import "./styles/index.css";
import "./styles/animation.css";

import Landing from "./component/Landing";
import StoryStep from "./component/StoryStep";
import Question from "./component/Question";
import Celebration from "./component/Celebration";
import NameGate from "./component/NameGate";
import { recipients } from "./data/recipients";

function App() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<"yes" | "ofcourse" | null>(null);
  const [recipientKey, setRecipientKey] = useState<string | null>(null);

  const recipient = recipientKey ? recipients[recipientKey] : null;

  if (!recipientKey) {
  return (
    <>
      <div className="ambient-bg" />
      <NameGate onValid={setRecipientKey} />
    </>
  );
}
  return (
    <main>
      {step === 0 && recipient && <Landing onNext={() => setStep(1)} recipient={recipient} />}
      {step > 0 && step <= 3 && recipient && (
        <StoryStep step={step} onNext={() => setStep(step + 1)} recipient={recipient} />
      )}
      {step === 4 && recipientKey && <Question onAnswer={(choice) => {
    setAnswer(choice);
    setStep(5);
  }}
recipientKey={recipientKey}
/>}
      {step === 5 && answer && <Celebration answer={answer} />}

      <div className="ambient-bg" />

    </main>

    
  );
}

export default App;
