import { useEffect, useState } from "react";

type Props = {
  answer: "yes" | "ofcourse";
};

export default function Celebration({ answer }: Props) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive(false);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="celebration fade-in">
      {active && <div className="celebration-effect" />}

      <div className="celebration-overlay" />

      <div className="celebration-card">
        <h1 className="celebration-title glow">
         {answer === "ofcourse" ? "She said of course ❤️" : "She said yes ❤️"}
        </h1>

        <p className="celebration-text">
          You just made me genuinely happy.
          <br />
          I’m really glad it’s you.
        </p>
      </div>
    </section>
  );
}
