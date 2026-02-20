import { motion } from "framer-motion";

interface TitleAnimationProps {
  phase: "intro" | "shrinking" | "complete";
  onShrinkComplete: () => void;
}

const TitleAnimation = ({ phase, onShrinkComplete }: TitleAnimationProps) => {
  return (
    <>
      {/* Full-screen dark overlay — starts fading as soon as text shines, gone when complete */}
      <motion.div
        className="fixed inset-0 z-50 bg-background pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{
          opacity: phase === "complete" ? 0 : phase === "intro" ? 0.15 : 0.15,
        }}
        transition={{
          duration: phase === "intro" ? 2.0 : 0.9,
          ease: "easeInOut",
        }}
      />

      {/*
        OCCUPIED text — anchored at left:0 top:0.
        x/y use calc() so "50%" always refers to the element's own width/height,
        making centering and corner-placement unit-safe for the browser to interpolate.

        Centered:   x = calc(50vw - 50%)  →  left edge = 50vw - halfWidth  = truly centered
        Top-right:  x = calc(100vw - 100% - 32px)  →  right edge = 32px from viewport right
      */}
      <motion.h1
        className="fixed z-[60] left-0 top-0 steel-text font-light leading-none tracking-[0.15em] uppercase"
        initial={{
          x: "calc(50vw - 50%)",
          y: "calc(50vh - 50%)",
          fontSize: "12vw",
        }}
        animate={
          phase === "intro"
            ? { x: "calc(50vw - 50%)", y: "calc(50vh - 50%)", fontSize: "12vw" }
            : { x: "calc(100vw - 100% - 32px)", y: "24px", fontSize: "6vw" }
        }
        transition={
          phase === "shrinking"
            ? { duration: 1.4, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0 }
        }
        onAnimationComplete={() => {
          if (phase === "shrinking") onShrinkComplete();
        }}
      >
        OCCUPIED
      </motion.h1>
    </>
  );
};

export default TitleAnimation;
