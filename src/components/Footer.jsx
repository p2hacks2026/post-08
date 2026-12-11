import { NavLink } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <NavLink to="/ranking">ランキング</NavLink>
      <NavLink to="/project/list">ホーム</NavLink>
      <NavLink to="/task/add">タスク追加</NavLink>
      <NavLink to="/mypage">マイページ</NavLink>
    </footer>
  );
};

export default Footer;
