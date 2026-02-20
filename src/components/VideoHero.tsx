import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface VideoHeroProps {
  show: boolean;
  starting?: boolean;
}

const VideoHero = ({ show, starting }: VideoHeroProps) => {
  const [revealBg, setRevealBg] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Start playing the video as soon as it's mounted (during intro/starting phase)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { });
    }
  }, []);

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        setRevealBg(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!show && !starting) return null;

  return (
    <motion.div
      className={`relative w-full ${starting && !show ? "fixed inset-0 z-0 pointer-events-none" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0.55 }}
      transition={{ duration: show ? 0.8 : 2.2, ease: "easeInOut" }}
    >
      {/* Hero content wrapper */}
      <div className="relative">
        {/* Large flanking text + video container */}
        <motion.div
          className="relative w-full overflow-hidden"
          initial={{ height: "100vh" }}
          animate={{ height: revealBg ? "65vh" : "100vh" }}
          transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
        >

          {/* Video */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            src="https://occupied.unadsgn.tw/wp-content/uploads/sites/4/2025/10/kv2.mp4#t=0.01"
            muted
            loop
            playsInline
            preload="auto"
          />
        </motion.div>

        {/* Nav links row at bottom of video */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a href="#" className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors uppercase">ABOUT</a>
          <a href="#" className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors uppercase">COLLECTION</a>
          <a href="#" className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors uppercase">EXPERIENCE</a>
          <a href="#" className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors uppercase">CONTACT</a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default VideoHero;
