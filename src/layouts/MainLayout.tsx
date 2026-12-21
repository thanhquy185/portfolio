import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight, BookOpenCheck, Github, GraduationCap,
  Linkedin, Mail, MapPin, MessageCircle, Phone, Printer, UserRound, UtensilsCrossed,
} from "lucide-react";
import TechStack from "@/components/TechStack";
import AbilitiesSection from "@/components/AbilitiesSection";
import "./portfolio.css";

const projects = [
  {
    number: "01", name: "VinaSocial", category: "Mạng xã hội",
    description: "Nền tảng chia sẻ bài viết, story và nhắn tin; các dịch vụ riêng xử lý tài khoản, nội dung, tương tác và thông báo.",
    technologies: ["Next.js", "Spring Boot", "Kafka", "MySQL"],
    repository: "https://github.com/thanhquy185/vinasocial",
    icon: MessageCircle, accent: "social",
  },
  {
    number: "02", name: "VinaClass", category: "Giáo dục",
    description: "Ứng dụng quản lý lớp học và thi trắc nghiệm trực tuyến, từ ngân hàng câu hỏi đến chấm điểm và thống kê kết quả.",
    technologies: ["React", "Laravel", "MySQL", "KaTeX"],
    repository: "https://github.com/thanhquy185/vinaclass",
    icon: BookOpenCheck, accent: "class",
  },
  {
    number: "03", name: "VinaEatery", category: "Nhà hàng",
    description: "Hệ thống quản lý bàn, thực đơn, gọi món tại bàn, thanh toán, nguyên liệu và báo cáo vận hành.",
    technologies: ["React", "Spring Boot", "MySQL", "Docker"],
    repository: "https://github.com/thanhquy185/vinaeatery",
    demo: "https://vinaeatery.vercel.app",
    icon: UtensilsCrossed, accent: "eatery",
  },
] as const;

const navigation = [
  { href: "#about", label: "Giới thiệu", number: "01" },
  { href: "#skills", label: "Kỹ năng", number: "02" },
  { href: "#abilities", label: "Năng lực", number: "03" },
  { href: "#education", label: "Học vấn", number: "04" },
  { href: "#projects", label: "Dự án", number: "05" },
] as const;

const MainLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState("about");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 25 });
  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.55 },
  };

  useEffect(() => {
    const updateActiveSection = () => {
      const current = navigation
        .map((item) => ({
          href: item.href,
          top: document.querySelector(item.href)?.getBoundingClientRect().top ?? Infinity,
        }))
        .filter((item) => item.top <= window.innerHeight * 0.38)
        .sort((a, b) => b.top - a.top)[0];
      setActiveSection(current?.href.slice(1) || "about");
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const name = import.meta.env.VITE_INFO_FULLNAME || "Trần Thanh Quy";
  const role = import.meta.env.VITE_INFO_ROLE || "Web Developer";
  const about = import.meta.env.VITE_ABOUT_DESC;
  const location = import.meta.env.VITE_CONTACT_LOCATION;
  const email = import.meta.env.VITE_CONTACT_MAIL;
  const phone = import.meta.env.VITE_CONTACT_PHONE;
  const university = import.meta.env.VITE_ACADEMIC_NAME;
  const course = import.meta.env.VITE_ACADEMIC_COURSE;
  const gpa = import.meta.env.VITE_ACADEMIC_GPA;
  const transcript = import.meta.env.VITE_PRINT_SCORE;
  const github = import.meta.env.VITE_SOCIAL_GITHUB || "https://github.com/thanhquy185";
  const linkedin = import.meta.env.VITE_SOCIAL_LINKEDIN;

  return (
    <div className="portfolio" id="top">
      <aside className="sidebar" aria-label="Hồ sơ và điều hướng">
        <div className="sidebar-progress-track" aria-hidden="true">
          <motion.div className="sidebar-progress" style={{ scaleY: reduceMotion ? scrollYProgress : smoothProgress }} />
        </div>
        <div className="sidebar-inner">
          <a href="#top" className="sidebar-photo-link" aria-label="Về đầu trang">
            <img className="sidebar-photo" src="/images/others/avatar.jpg" alt={"Ảnh chân dung " + name} />
          </a>
          <div className="sidebar-contact-bubble">
            <span className="handwritten">Liên hệ</span>
            <div className="sidebar-contact-list">
              {phone && <a href={"tel:" + phone.replace(/[^\d+]/g, "")}><Phone size={16} />{phone}</a>}
              {email && <a href={"mailto:" + email}><Mail size={16} />{email}</a>}
              {location && <span><MapPin size={16} />{location}</span>}
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub của Trần Thanh Quy"><Github size={16} />thanhquy185</a>
              {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn của Trần Thanh Quy"><Linkedin size={16} />Thanh Quy</a>}
            </div>
          </div>
          <nav className="sidebar-nav" aria-label="Điều hướng chính">
            <span className="sidebar-nav-caption">Mục lục</span>
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.href}
                className={activeSection === item.href.slice(1) ? "active" : undefined}
                aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
                onClick={() => setActiveSection(item.href.slice(1))}
              ><span>{item.number}</span>{item.label}</a>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <button type="button" onClick={() => window.print()}><Printer size={18} /><span>In CV</span></button>
          </div>
        </div>
      </aside>

      <div className="content-column">
        <main className="main-content">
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

          <div className="resume-board">
            <div className="board-timeline" aria-hidden="true" />

            <motion.section {...reveal} className="board-section" id="about" aria-labelledby="about-title">
              <h2 className="section-ribbon ribbon-green" id="about-title"><UserRound size={19} /> Giới thiệu</h2>
              <div className="lined-paper">
                <p className="paper-lead">Xin chào, rất vui vì bạn ghé qua!</p>
                <p>{about}</p>
              </div>
            </motion.section>

              <motion.section {...reveal} className="board-section" id="skills" aria-labelledby="skills-title">
                <h2 className="section-ribbon ribbon-red" id="skills-title">⌘ Kỹ năng</h2>
                <TechStack />
              </motion.section>

              <motion.section {...reveal} className="board-section" id="abilities" aria-labelledby="abilities-title">
                <h2 className="section-ribbon ribbon-teal" id="abilities-title">✦ Năng lực</h2>
                <AbilitiesSection />
              </motion.section>

              <motion.section {...reveal} className="board-section" id="education" aria-labelledby="education-title">
                <h2 className="section-ribbon ribbon-orange" id="education-title"><GraduationCap size={21} /> Học vấn</h2>
                <div className="lined-paper education-paper">
                  <h3>{university}</h3>
                  <p>{course}</p>
                  {gpa && <p>{gpa}</p>}
                  {transcript && <a href={transcript} target="_blank" rel="noopener noreferrer">Xem bảng điểm <ArrowUpRight size={15} /></a>}
                </div>
              </motion.section>

              <motion.section {...reveal} className="board-section" id="projects" aria-labelledby="projects-title">
                <h2 className="section-ribbon ribbon-purple" id="projects-title">✦ Dự án</h2>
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
                        <div className="project-card-top"><span>{project.number} / {project.category}</span><Icon size={24} strokeWidth={1.8} /></div>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                        <div className="project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                        <div className="project-card-links">
                          <a href={project.repository} target="_blank" rel="noopener noreferrer">Mã nguồn <ArrowUpRight size={15} /></a>
                          {"demo" in project && <a href={project.demo} target="_blank" rel="noopener noreferrer">Demo <ArrowUpRight size={15} /></a>}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
                <a className="all-projects-link" href={github} target="_blank" rel="noopener noreferrer">Xem thêm trên GitHub <ArrowUpRight size={16} /></a>
              </motion.section>
          </div>
          <div className="end-note" id="contact"><span>Cảm ơn bạn đã xem portfolio của tôi.</span><a href={"mailto:" + email}>Liên hệ với tôi <ArrowUpRight size={17} /></a></div>
        </main>
        <footer className="footer">© {new Date().getFullYear()} {name}</footer>
      </div>
    </div>
  );
};

export default MainLayout;
