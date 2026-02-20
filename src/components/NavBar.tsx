import { motion } from "framer-motion";

interface NavBarProps {
  show: boolean;
}

const NavBar = ({ show }: NavBarProps) => {
  if (!show) return null;

  const links = ["ABOUT", "COLLECTION", "EXPERIENCE", "CONTACT"];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-8 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="flex items-center gap-16">
        {links.slice(0, 2).map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors duration-300 uppercase"
          >
            {link}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-16">
        {links.slice(2).map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs tracking-[0.3em] text-foreground/80 hover:text-foreground transition-colors duration-300 uppercase"
          >
            {link}
          </a>
        ))}
      </div>
    </motion.nav>
  );
};

export default NavBar;
