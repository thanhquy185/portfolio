import { ArrowLeft, ArrowUpRight, House } from "lucide-react";
import "@/assets/styles/portfolio.css";
import "@/assets/styles/not-found.css";

const NotFoundPage: React.FC = () => (
  <div className="portfolio not-found-page">
    <main className="not-found-card" aria-labelledby="not-found-title">
      <div className="not-found-art" aria-hidden="true">
        <span className="not-found-code">404</span>
        <span className="not-found-badge">TRANG KHÔNG TỒN TẠI</span>
      </div>
      <div className="not-found-content">
        <span className="handwritten not-found-note">Ơ, bạn đi lạc rồi!</span>
        <h1 id="not-found-title">Không tìm thấy trang</h1>
        <p className="not-found-description">
          Đường dẫn này không tồn tại hoặc đã được chuyển đi nơi khác.
          Hãy quay lại portfolio để tiếp tục nhé.
        </p>
        <div className="not-found-actions">
          <a className="not-found-home" href="/">
            <House size={18} />
            <span>Về trang chủ</span>
            <ArrowUpRight size={16} />
          </a>
          <button className="not-found-back" type="button" onClick={() => window.history.back()}>
            <ArrowLeft size={17} />
            <span>Quay lại</span>
          </button>
        </div>
      </div>
    </main>
  </div>
);

export default NotFoundPage;
