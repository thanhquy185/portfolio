import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpenCheck, MessageCircle, UtensilsCrossed } from "lucide-react";
import PortfolioSection from "./PortfolioSection";

const projects = [
  {
    number: "01",
    name: "VinaSocial",
    category: "Mạng xã hội",
    description: "Nền tảng chia sẻ bài viết, story và nhắn tin; các dịch vụ riêng xử lý tài khoản, nội dung, tương tác và thông báo.",
    technologies: ["Next.js", "Spring Boot", "Kafka", "MySQL"],
    repository: "https://github.com/thanhquy185/vinasocial",
    icon: MessageCircle,
    accent: "social",
  },
  {
    number: "02",
    name: "VinaClass",
    category: "Giáo dục",
    description: "Ứng dụng quản lý lớp học và thi trắc nghiệm trực tuyến, từ ngân hàng câu hỏi đến chấm điểm và thống kê kết quả.",
    technologies: ["React", "Laravel", "MySQL", "KaTeX"],
    repository: "https://github.com/thanhquy185/vinaclass",
    icon: BookOpenCheck,
    accent: "class",
  },
  {
    number: "03",
    name: "VinaEatery",
    category: "Nhà hàng",
    description: "Hệ thống quản lý bàn, thực đơn, gọi món tại bàn, thanh toán, nguyên liệu và báo cáo vận hành.",
    technologies: ["React", "Spring Boot", "MySQL", "Docker"],
    repository: "https://github.com/thanhquy185/vinaeatery",
    demo: "https://vinaeatery.vercel.app",
    icon: UtensilsCrossed,
    accent: "eatery",
  },
] as const;

type ProjectsSectionProps = {
  github: string;
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ github }) => {
  const reduceMotion = useReducedMotion();

  return (
    <PortfolioSection id="projects" title="✦ Dự án" ribbonClass="ribbon-purple">
      <div className="project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              className={"project-card project-" + project.accent}
              key={project.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
            >
              <div className="project-card-top">
                <span>{project.number} / {project.category}</span>
                <Icon size={24} strokeWidth={1.8} />
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="project-card-links">
                <a href={project.repository} target="_blank" rel="noopener noreferrer">
                  Mã nguồn <ArrowUpRight size={15} />
                </a>
                {"demo" in project && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    Demo <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
      <a className="all-projects-link" href={github} target="_blank" rel="noopener noreferrer">
        Xem thêm trên GitHub <ArrowUpRight size={16} />
      </a>
    </PortfolioSection>
  );
};

export default ProjectsSection;
