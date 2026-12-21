import { ArrowUpRight, GraduationCap } from "lucide-react";
import PortfolioSection from "./PortfolioSection";

type EducationSectionProps = {
  university?: string;
  course?: string;
  gpa?: string;
  transcript?: string;
};

const EducationSection: React.FC<EducationSectionProps> = ({
  university,
  course,
  gpa,
  transcript,
}) => (
  <PortfolioSection
    id="education"
    title="Học vấn"
    ribbonClass="ribbon-orange"
    icon={<GraduationCap size={21} />}
  >
    <div className="lined-paper education-paper">
      <h3>{university}</h3>
      <p>{course}</p>
      {gpa && <p>{gpa}</p>}
      {transcript && (
        <a href={transcript} target="_blank" rel="noopener noreferrer">
          Xem bảng điểm <ArrowUpRight size={15} />
        </a>
      )}
    </div>
  </PortfolioSection>
);

export default EducationSection;
