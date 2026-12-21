import { UserRound } from "lucide-react";
import PortfolioSection from "./PortfolioSection";

type AboutSectionProps = {
  description?: string;
};

const AboutSection: React.FC<AboutSectionProps> = ({ description }) => (
  <PortfolioSection
    id="about"
    title="Giới thiệu"
    ribbonClass="ribbon-green"
    icon={<UserRound size={19} />}
  >
    <div className="lined-paper">
      <p className="paper-lead">Xin chào, rất vui vì bạn ghé qua!</p>
      <p>{description}</p>
    </div>
  </PortfolioSection>
);

export default AboutSection;
