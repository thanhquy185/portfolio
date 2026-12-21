import { ArrowUpRight } from "lucide-react";
import AboutSection from "@/components/portfolio/AboutSection";
import AbilitiesSection from "@/components/portfolio/AbilitiesSection";
import EducationSection from "@/components/portfolio/EducationSection";
import HeroSection from "@/components/portfolio/HeroSection";
import PortfolioSidebar from "@/components/portfolio/PortfolioSidebar";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import "@/assets/styles/portfolio.css";

const MainPage: React.FC = () => {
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
      <PortfolioSidebar
        name={name}
        location={location}
        email={email}
        phone={phone}
        github={github}
        linkedin={linkedin}
      />
      <div className="content-column">
        <main className="main-content">
          <HeroSection name={name} role={role} />
          <div className="resume-board">
            <div className="board-timeline" aria-hidden="true" />
            <AboutSection description={about} />
            <SkillsSection />
            <AbilitiesSection />
            <EducationSection
              university={university}
              course={course}
              gpa={gpa}
              transcript={transcript}
            />
            <ProjectsSection github={github} />
          </div>
          <div className="end-note" id="contact">
            <span>Cảm ơn bạn đã xem portfolio của tôi.</span>
            <a href={"mailto:" + email}>
              Liên hệ với tôi <ArrowUpRight size={17} />
            </a>
          </div>
        </main>
        <footer className="footer">© {new Date().getFullYear()} {name}</footer>
      </div>
    </div>
  );
};

export default MainPage;
