import { motion, useReducedMotion } from "framer-motion";

type HeroSectionProps = {
  name: string;
  role: string;
};

const HeroSection: React.FC<HeroSectionProps> = ({ name, role }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-stage" aria-labelledby="hero-title">
      <motion.div
        className="intro-panel"
        initial={reduceMotion ? false : { opacity: 0, x: 22 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="intro-greeting">
          <span>Xin chào, mình là </span>
          <strong>{name}</strong>
        </div>
        <h1 id="hero-title">{role}</h1>
        <div className="intro-divider" />
        <p>Sinh viên Công nghệ Thông tin</p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
