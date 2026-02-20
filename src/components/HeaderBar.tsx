import { motion } from "framer-motion";

const HeaderBar = () => {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between h-14 px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left: short logo + divider */}
      <div className="flex items-center gap-6">
        <span className="steel-text-complete text-sm font-light tracking-[0.3em] uppercase">
          佔領
        </span>
        <div className="w-px h-6 bg-foreground/30" />
      </div>

      {/* Right: OCCUPIED at same size as animation end */}
      <span className="steel-text-complete text-sm font-light leading-none tracking-[0.3em] uppercase">
        OCCUPIED
      </span>
    </motion.header>
  );
};

export default HeaderBar;
