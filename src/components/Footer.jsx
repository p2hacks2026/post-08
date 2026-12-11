import { NavLink, useNavigate } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <button
        type="button"
        className="footer-back"
        onClick={() => navigate(-1)}
      >
        ← 戻る
      </button>

      <NavLink to="/mypage">ホーム</NavLink>
    </footer>
  );
};

export default Footer;
