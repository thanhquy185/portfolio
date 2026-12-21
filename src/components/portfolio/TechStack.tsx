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
      { name: "C++", icon: SiCplusplus, color: "#00599c" },
      { name: "C#", icon: TbBrandCSharp, color: "#68217a" },
      { name: "Java", icon: SiOpenjdk, color: "#b24b2b" },
    ],
  },
  {
    title: "Frontend",
    technologies: [
      { name: "HTML5", icon: SiHtml5, color: "#c34b21" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1672b3" },
      { name: "JavaScript", icon: SiJavascript, color: "#866d00" },
      { name: "TypeScript", icon: SiTypescript, color: "#286eb6" },
      { name: "React", icon: SiReact, color: "#007590" },
      { name: "Next.js", icon: SiNextdotjs, color: "#263331" },
      { name: "SCSS", icon: SiSass, color: "#a83776" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#00758b" },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Spring Boot", icon: SiSpringboot, color: "#3f7e13" },
      { name: ".NET", icon: SiDotnet, color: "#6530b2" },
      { name: "Laravel", icon: SiLaravel, color: "#bd332c" },
    ],
  },
  {
    title: "Dữ liệu & cache",
    technologies: [
      { name: "MySQL", icon: SiMysql, color: "#006f88" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
      { name: "SQL Server", icon: DiMsqlServer, color: "#b6372f" },
      { name: "Redis", icon: SiRedis, color: "#c83b31" },
    ],
  },
  {
    title: "Công cụ",
    technologies: [
      { name: "Git", icon: SiGit, color: "#bd4b29" },
      { name: "Docker", icon: SiDocker, color: "#1978ad" },
      { name: "Postman", icon: SiPostman, color: "#bc5627" },
      { name: "Figma", icon: SiFigma, color: "#8b45a0" },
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
