import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Printer } from "lucide-react";

const navigation = [
  { href: "#about", label: "Giới thiệu", number: "01" },
  { href: "#skills", label: "Kỹ năng", number: "02" },
  { href: "#abilities", label: "Năng lực", number: "03" },
  { href: "#education", label: "Học vấn", number: "04" },
  { href: "#projects", label: "Dự án", number: "05" },
] as const;

type PortfolioSidebarProps = {
  name: string;
  location?: string;
  email?: string;
  phone?: string;
  github: string;
  linkedin?: string;
};

const PortfolioSidebar: React.FC<PortfolioSidebarProps> = ({
  name,
  location,
  email,
  phone,
  github,
  linkedin,
}) => {
  const [activeSection, setActiveSection] = useState("about");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 25 });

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

  return (
    <aside className="sidebar" aria-label="Hồ sơ và điều hướng">
      <div className="sidebar-progress-track" aria-hidden="true">
        <motion.div
          className="sidebar-progress"
          style={{ scaleY: reduceMotion ? scrollYProgress : smoothProgress }}
        />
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
            >
              <span>{item.number}</span>{item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button type="button" onClick={() => window.print()}>
            <Printer size={18} />
            <span>In CV</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default PortfolioSidebar;
