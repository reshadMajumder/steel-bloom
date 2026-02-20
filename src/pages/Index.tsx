import { useState, useEffect } from "react";
import redBg from "@/assets/red-bg.jpg";
import TitleAnimation from "@/components/TitleAnimation";
import VideoHero from "@/components/VideoHero";

type Phase = "intro" | "shrinking" | "video" | "complete";

const Index = () => {
  const [phase, setPhase] = useState<Phase>("intro");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (phase === "intro") {
        setPhase("shrinking");
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [phase]);

  const handleShrinkComplete = () => {
    setPhase("video");
  };

  // Map internal phase to what TitleAnimation expects
  const titlePhase =
    phase === "intro" ? "intro"
      : phase === "shrinking" ? "shrinking"
        : "complete";

  return (
    <div
      className="min-h-screen w-full bg-background"
      style={{
        backgroundImage: phase === "video" || phase === "complete" ? `url(${redBg})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* TitleAnimation always renders — overlay fades out, text stays as header */}
      <TitleAnimation phase={titlePhase} onShrinkComplete={handleShrinkComplete} />

      <VideoHero show={phase === "video" || phase === "complete"} starting={phase === "intro" || phase === "shrinking"} />

      {(phase === "video" || phase === "complete") && (
        <div className="relative z-10 py-32 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm tracking-[0.4em] text-foreground/60 uppercase">
              TO FILL, EXIST IN, OR TO KEEP SOMEONE INTERESTED
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
