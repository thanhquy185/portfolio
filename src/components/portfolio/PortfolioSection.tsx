import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type PortfolioSectionProps = {
  id: string;
  title: string;
  ribbonClass: string;
  icon?: ReactNode;
  children: ReactNode;
};

const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  id,
  title,
  ribbonClass,
  icon,
  children,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
      className="board-section"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <h2 className={`section-ribbon ${ribbonClass}`} id={`${id}-title`}>
        {icon}
        {title}
      </h2>
      {children}
    </motion.section>
  );
};

export default PortfolioSection;
