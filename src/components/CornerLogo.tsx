import { motion } from "framer-motion";

const CornerLogo = () => {
  return (
    <motion.div
      className="fixed top-6 right-8 z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span className="steel-text-complete text-2xl font-light tracking-[0.2em] uppercase">
        OCCUPIED
      </span>
    </motion.div>
  );
};

export default CornerLogo;
