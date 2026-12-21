import PortfolioSection from "./PortfolioSection";
import TechStack from "./TechStack";

const SkillsSection: React.FC = () => (
  <PortfolioSection id="skills" title="⌘ Kỹ năng" ribbonClass="ribbon-red">
    <TechStack />
  </PortfolioSection>
);

export default SkillsSection;
