import { motion, useReducedMotion } from "framer-motion";
import {
  Blocks,
  Database,
  GitBranch,
  LayoutDashboard,
  ServerCog,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import "@/assets/styles/abilities.css";
import PortfolioSection from "./PortfolioSection";

type Ability = {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: string;
};

const abilities: Ability[] = [
  {
    title: "Xây dựng giao diện",
    description: "Triển khai giao diện web rõ ràng với React, TypeScript và các công cụ CSS.",
    icon: LayoutDashboard,
    tone: "sky",
  },
  {
    title: "Thiết kế responsive",
    description: "Sắp xếp nội dung để trang dễ xem và dễ thao tác trên máy tính lẫn điện thoại.",
    icon: Smartphone,
    tone: "coral",
  },
  {
    title: "Phát triển backend",
    description: "Xử lý nghiệp vụ và xây dựng API bằng Spring Boot hoặc Laravel.",
    icon: ServerCog,
    tone: "violet",
  },
  {
    title: "Làm việc với dữ liệu",
    description: "Thiết kế bảng, viết truy vấn và kết nối ứng dụng với cơ sở dữ liệu quan hệ.",
    icon: Database,
    tone: "mint",
  },
  {
    title: "Tích hợp hệ thống",
    description: "Kết nối giao diện, API và các dịch vụ cần thiết cho luồng sử dụng hoàn chỉnh.",
    icon: Blocks,
    tone: "amber",
  },
  {
    title: "Cộng tác với Git",
    description: "Quản lý thay đổi mã nguồn và phối hợp trong các dự án làm việc nhóm.",
    icon: GitBranch,
    tone: "blue",
  },
];

const AbilitiesSection: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <PortfolioSection id="abilities" title="✦ Năng lực" ribbonClass="ribbon-teal">
      <div className="abilities-grid">
        {abilities.map(({ title, description, icon: Icon, tone }, index) => (
          <motion.article
            className={"ability-card ability-card--" + tone}
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.045 }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
          >
            <div className="ability-card-top">
              <span className="ability-icon"><Icon size={27} strokeWidth={1.7} aria-hidden="true" /></span>
              <span className="ability-count">{String(index + 1).padStart(2, "0")} / 06</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </PortfolioSection>
  );
};

export default AbilitiesSection;
