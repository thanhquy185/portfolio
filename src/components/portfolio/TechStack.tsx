import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaCss3Alt } from "react-icons/fa";
import {
  SiBootstrap,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiSass,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { motion, useReducedMotion } from "framer-motion";

type Technology = {
  name: string;
  icon: IconType;
  color: string;
};

const groups: { title: string; technologies: Technology[] }[] = [
  {
    title: "Ngôn ngữ",
    technologies: [
      { name: "C++", icon: SiCplusplus, color: "#4774a7" },
      { name: "C#", icon: TbBrandCSharp, color: "#7953a2" },
      { name: "Java", icon: SiOpenjdk, color: "#b96c50" },
    ],
  },
  {
    title: "Frontend",
    technologies: [
      { name: "HTML5", icon: SiHtml5, color: "#cf6b43" },
      { name: "CSS3", icon: FaCss3Alt, color: "#397fba" },
      { name: "JavaScript", icon: SiJavascript, color: "#a48622" },
      { name: "TypeScript", icon: SiTypescript, color: "#4075a8" },
      { name: "React", icon: SiReact, color: "#358ca3" },
      { name: "Next.js", icon: SiNextdotjs, color: "#263331" },
      { name: "SCSS", icon: SiSass, color: "#ac6d8a" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7954ac" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#3b99a9" },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#679744" },
      { name: ".NET", icon: SiDotnet, color: "#7751a4" },
      { name: "Laravel", icon: SiLaravel, color: "#c95049" },
    ],
  },
  {
    title: "Dữ liệu & cache",
    technologies: [
      { name: "MySQL", icon: SiMysql, color: "#477c8d" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#476b95" },
      { name: "SQL Server", icon: DiMsqlServer, color: "#ad5b51" },
      { name: "Redis", icon: SiRedis, color: "#b85650" },
    ],
  },
  {
    title: "Công cụ",
    technologies: [
      { name: "Git", icon: SiGit, color: "#bd6048" },
      { name: "Docker", icon: SiDocker, color: "#4489b6" },
      { name: "Postman", icon: SiPostman, color: "#c16e4e" },
      { name: "Figma", icon: SiFigma, color: "#946f78" },
    ],
  },
];

const TechStack: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="tech-groups"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      {groups.map((group, index) => (
        <section className="tech-group" key={group.title} aria-labelledby={`tech-group-${index}`}>
          <div className="tech-group-heading">
            <h3 id={`tech-group-${index}`}>{group.title}</h3>
          </div>
          <div className="tech-grid">
            {group.technologies.map(({ name, icon: Icon, color }) => (
              <motion.div
                className="tech-tile"
                key={name}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Icon className="tech-icon" aria-hidden="true" style={{ color }} />
                <span>{name}</span>
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </motion.div>
  );
};

export default TechStack;
