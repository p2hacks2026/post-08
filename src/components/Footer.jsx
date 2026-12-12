import { NavLink, useNavigate } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <button
        type="button"
        className="footer-item"
        onClick={() => navigate(-1)}
        aria-label="前の画面に戻る"
        title="戻る"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-icon">
          <path
            d="M15 18l-6-6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <NavLink
        to="/mypage"
        className={({ isActive }) => `footer-item ${isActive ? "active" : ""}`}
        aria-label="ホーム"
        title="ホーム"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="footer-icon">
          <path
            d="M3 10.5L12 3l9 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 9.5V21h13V9.5M9 21v-7h6v7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </NavLink>
    </footer>
  );
};

export default Footer;
