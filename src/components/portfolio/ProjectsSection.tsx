import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpenCheck, ChevronDown, ImageIcon, MessageCircle, UtensilsCrossed, type LucideIcon } from "lucide-react";
import PortfolioSection from "./PortfolioSection";

type ProjectNote = {
  title: string;
  body: string;
};

type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  notes: ProjectNote[];
  status: string;
  implementationPeriod: string;
  technologies: string[];
  repository: string;
  demo?: string;
  images: ProjectImage[];
  icon: LucideIcon;
  accent: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "VinaSocial",
    category: "Mạng xã hội",
    description: "Ứng dụng mạng xã hội trên web để xây dựng trang cá nhân, chia sẻ bài viết, reel và story, kết nối và trò chuyện.",
    notes: [
      {
        title: "Tài khoản và trang cá nhân",
        body: "Có các luồng đăng ký, đăng nhập, xác minh và khôi phục mật khẩu bằng OTP; xác thực hai lớp phụ thuộc cấu hình email/SMS. Người dùng có thể chỉnh sửa hồ sơ, ảnh đại diện và thiết lập quyền riêng tư.",
      },
      {
        title: "Nội dung và khám phá",
        body: "Bảng tin hỗ trợ tạo, sửa bài viết kèm ảnh hoặc video và chọn đối tượng xem. Người dùng có thể tạo reel, story có thời hạn, lưu story vào tin nổi bật và tìm kiếm tài khoản hoặc nội dung công khai.",
      },
      {
        title: "Kết nối và tương tác",
        body: "Có theo dõi và yêu cầu theo dõi cho tài khoản riêng tư, chặn tài khoản và danh sách bạn thân. Bài viết hỗ trợ thích, bình luận, lưu, đăng lại, chia sẻ; người dùng có thể gửi báo cáo nội dung hoặc tài khoản.",
      },
      {
        title: "Trò chuyện",
        body: "Tin nhắn cá nhân và nhóm hỗ trợ tệp đính kèm cùng trạng thái đã đọc. Yêu cầu nhắn tin và quản lý thành viên nhóm đã có giao diện và API tương ứng.",
      },
      {
        title: "Thông báo và quản trị",
        body: "Thông báo trong ứng dụng có bộ đếm và thao tác đánh dấu đã đọc; sự kiện nhận được phụ thuộc service phát sự kiện và cấu hình. Khu vực quản trị có giao diện và API để quản lý tài khoản, kiểm duyệt nội dung và xử lý báo cáo.",
      },
      {
        title: "Thiết kế hệ thống",
        body: "Website Next.js gọi các Spring Boot service qua API Gateway. Các service được tách theo miền nghiệp vụ, đăng ký qua Eureka, lấy cấu hình từ ConfigService; một số sự kiện được chuyển qua Kafka.",
      },
    ],
    status: "Một số luồng tích hợp còn cần kiểm thử đầu cuối. Gọi thoại/video và mã hóa đầu cuối ở mức prototype; thống kê chuyên sâu cùng tùy chọn vị trí, âm nhạc, cộng tác viên đang hoàn thiện.",
    implementationPeriod: "15/08/2026 – 11/11/2026",
    technologies: ["Next.js", "Spring Boot", "Kafka", "MySQL"],
    images: [],
    repository: "https://github.com/thanhquy185/vinasocial",
    icon: MessageCircle,
    accent: "social",
  },
  {
    number: "02",
    name: "VinaClass",
    category: "Giáo dục",
    description: "Đồ án nhóm xây dựng hệ thống quản lý lớp học phần và thi trắc nghiệm trực tuyến cho quản trị viên, giảng viên và sinh viên.",
    notes: [
      {
        title: "Tài khoản và phân quyền",
        body: "Sinh viên có thể đăng ký và xác thực email bằng OTP; người dùng đăng nhập bằng mật khẩu hoặc Google khi dịch vụ được cấu hình. Hồ sơ cá nhân, vai trò và quyền truy cập được kiểm tra trên giao diện và API.",
      },
      {
        title: "Quản trị đào tạo",
        body: "Quản trị viên quản lý người dùng, nhóm quyền, môn học, chương và mức độ khó; đồng thời phân công môn cho giảng viên để giới hạn phạm vi tạo lớp, câu hỏi và đề thi.",
      },
      {
        title: "Lớp học phần",
        body: "Giảng viên tạo lớp cho môn được phân công, cấp mã mời, nhập danh sách sinh viên từ Excel với bước xem trước và xuất danh sách lớp. Sinh viên tham gia lớp bằng mã, theo dõi bài kiểm tra được giao.",
      },
      {
        title: "Ngân hàng câu hỏi và đề thi",
        body: "Câu hỏi được phân loại theo môn, chương và độ khó, hỗ trợ công thức KaTeX, ảnh, đáp án và lời giải. Giảng viên chọn câu hỏi hoặc sinh đề theo tiêu chí, đặt thời gian, số lượt thi, trộn câu hỏi/đáp án và quy định cách công bố kết quả.",
      },
      {
        title: "Làm bài và đánh giá",
        body: "Sinh viên làm bài theo hạn nộp từ máy chủ, lưu câu trả lời, đánh dấu câu cần xem lại và tiếp tục lượt thi nếu cấu hình cho phép. Giảng viên xem bài nộp, điểm, các sự kiện giám sát đã hỗ trợ và xuất bảng điểm Excel; sinh viên xem kết quả theo quyền công bố.",
      },
      {
        title: "Kiến trúc",
        body: "React SPA gọi Laravel REST API; backend dùng MySQL và database queue cho tác vụ nộp bài khi hết giờ.",
      },
    ],
    status: "Đồ án còn rà soát phân quyền, chuyển đổi dữ liệu cũ và kiểm chứng luồng học liệu, thống kê, thi khi mạng không ổn định. Giám sát thi mới ghi nhận một số sự kiện trình duyệt; chưa có giám sát liên tục bằng webcam hoặc làm bài ngoại tuyến hoàn chỉnh.",
    implementationPeriod: "18/10/2026 – 18/12/2026",
    technologies: ["React", "TypeScript", "Laravel", "MySQL", "KaTeX"],
    images: [],
    repository: "https://github.com/thanhquy185/vinaclass",
    icon: BookOpenCheck,
    accent: "class",
  },
  {
    number: "03",
    name: "VinaEatery",
    category: "Nhà hàng",
    description: "Đồ án quản lý nhà hàng nhiều doanh nghiệp, nhiều chi nhánh, kết nối khách hàng, nhân viên, chủ doanh nghiệp và quản trị viên.",
    notes: [
      {
        title: "Phạm vi quyền và dữ liệu",
        body: "Một tài khoản có thể liên quan đến nhiều doanh nghiệp hoặc chi nhánh. Quyền được thiết kế theo tư cách thành viên, phân công nhân viên và chức năng; dữ liệu giao dịch gắn với chi nhánh phát sinh.",
      },
      {
        title: "Khám phá và đặt bàn",
        body: "Trang công khai có mã để khách tìm chi nhánh, xem địa điểm, giờ phục vụ và thực đơn. Mã nguồn cũng có luồng tạo, xem, hủy đặt bàn; nhân viên quản lý tầng, sơ đồ, trạng thái và phiên sử dụng bàn. Luồng đặt bàn hai phía còn cần kiểm chứng thực tế.",
      },
      {
        title: "Gọi món và phục vụ",
        body: "Mã nguồn có phiên bàn và giao diện quét QR để xem thực đơn, gửi món, theo dõi đơn; nhân viên xác nhận hoặc từ chối món và xử lý yêu cầu của khách. Có mã cho hội thoại và thông báo trạng thái qua WebSocket, nhưng quyền truy cập phiên bàn và luồng bếp vẫn đang tích hợp.",
      },
      {
        title: "Danh mục món và nguyên liệu",
        body: "Doanh nghiệp quản lý món chuẩn, nguyên liệu và nhà cung cấp dùng chung; chi nhánh kích hoạt món, đặt giá và đưa vào thực đơn. Công thức có phiên bản để giữ dấu vết nguyên liệu tại thời điểm gọi món.",
      },
      {
        title: "Hóa đơn và thanh toán",
        body: "Mã nguồn có bước chốt món, lưu tên và giá món tại thời điểm giao dịch, lập hóa đơn và ghi nhận các lần thanh toán. Các phương thức tiền mặt, chuyển khoản/QR, thẻ và ví điện tử có mã tích hợp; callback của nhà cung cấp chưa được xác nhận đầy đủ.",
      },
      {
        title: "Mua hàng và quản lý kho",
        body: "Kho trung tâm và kho chi nhánh theo dõi số dư, lô hàng và sổ biến động. Phía server có xử lý đơn mua, nhận hàng, công nợ và điều chuyển; giao diện, dữ liệu thực tế và đối soát vẫn cần hoàn thiện.",
      },
      {
        title: "Nhân sự và quản trị đối tác",
        body: "Mã nguồn có quản lý nhân viên, phân công chi nhánh, ca làm và chấm công. CRM có dữ liệu khách hàng, lịch sử tương tác, phân nhóm và ghi chú theo quyền; quyền truy cập và dữ liệu tổng hợp còn cần kiểm chứng. Quản trị viên tiếp nhận đối tác, quản lý doanh nghiệp/chi nhánh và xét duyệt thay đổi thông tin pháp lý.",
      },
      {
        title: "Báo cáo vận hành",
        body: "Dashboard có mã cho doanh thu, chi phí, lợi nhuận và so sánh chi nhánh theo quyền của chủ doanh nghiệp. Truy vấn, giá vốn và số liệu báo cáo còn cần được kiểm chứng trên cơ sở dữ liệu thực tế.",
      },
    ],
    status: "Mã nguồn đang chuyển đổi mô hình dữ liệu và API. Các luồng từ gọi món qua QR đến thanh toán, kho, báo cáo và quyền truy cập còn cần tích hợp, đối soát và kiểm thử đầu cuối; tính lương và chatbot mới là định hướng hoặc giao diện mẫu.",
    implementationPeriod: "19/07/2025 – 18/10/2026",
    technologies: ["React", "TypeScript", "Spring Boot", "MySQL", "Redis", "WebSocket"],
    images: [],
    repository: "https://github.com/thanhquy185/vinaeatery",
    demo: "https://vinaeatery.vercel.app",
    icon: UtensilsCrossed,
    accent: "eatery",
  },
];

const ProjectGallery: React.FC<{ name: string; images: ProjectImage[] }> = ({ name, images }) => {
  if (images.length === 0) {
    return (
      <div className="project-gallery-empty">
        <ImageIcon size={23} strokeWidth={1.6} aria-hidden="true" />
        <span>Ảnh dự án</span>
        <small>Sẽ bổ sung sau</small>
      </div>
    );
  }

  return (
    <div className="project-gallery">
      <div className="project-gallery-track" role="region" aria-label={`Ảnh dự án ${name}`} tabIndex={0}>
        {images.map((item) => (
          <figure className="project-gallery-item" key={item.src}>
            <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Xem ảnh ${item.caption} của ${name} ở kích thước đầy đủ`}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </a>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      {images.length > 1 && <span className="project-gallery-hint">Cuộn ngang để xem thêm ảnh</span>}
    </div>
  );
};

type ProjectsSectionProps = {
  github: string;
};

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ github }) => {
  const reduceMotion = useReducedMotion();

  return (
    <PortfolioSection id="projects" title="✦ Dự án" ribbonClass="ribbon-purple">
      <div className="project-stories">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              className={"project-story project-" + project.accent}
              key={project.name}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="project-story-main">
                <div className="project-story-content">
                  <div className="project-story-kicker">
                    <span className="project-story-number">{project.number}</span>
                    <span className="project-story-kicker-divider" aria-hidden="true">/</span>
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-story-lead">{project.description}</p>
                  <div className="project-story-footer">
                    <div className="project-story-period">
                      <span>Thời gian thực hiện</span>
                      <p>{project.implementationPeriod}</p>
                    </div>
                    <div className="project-story-stack">
                      <span>Công nghệ</span>
                      <p>{project.technologies.join(" · ")}</p>
                    </div>
                    <div className="project-story-links">
                      <a href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`Mã nguồn ${project.name} (mở trong tab mới)`}>
                        Mã nguồn <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo ${project.name} (mở trong tab mới)`}>
                          Demo <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <ProjectGallery name={project.name} images={project.images} />
              </div>

              <details className="project-story-more">
                <summary>Xem chi tiết dự án <ChevronDown size={17} aria-hidden="true" /></summary>
                {project.notes.length > 0 && (
                  <div className="project-story-notes">
                    {project.notes.map((note) => (
                      <section className="project-story-note" key={note.title}>
                        <h4>{note.title}</h4>
                        <p>{note.body}</p>
                      </section>
                    ))}
                  </div>
                )}
                <p className="project-story-status"><strong>Hiện trạng:</strong> {project.status}</p>
              </details>
            </motion.article>
          );
        })}
      </div>
      <a className="all-projects-link" href={github} target="_blank" rel="noopener noreferrer">
        Xem thêm trên GitHub <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </PortfolioSection>
  );
};

export default ProjectsSection;
