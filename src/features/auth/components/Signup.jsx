import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("パスワードが一致しません");
      return;
    }

    // 今は画面だけなので、登録処理は行わない
    navigate("/login");
  };

  return (
    <div className="signup-page">
      <h1>新規登録</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="userName">ユーザー名</label>
          <input
            id="userName"
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="ユーザー名を入力"
            required
          />
        </div>

        <div>
          <label htmlFor="email">メールアドレス</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="password">パスワード</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="パスワードを入力"
            required
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">パスワード（確認用）</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="もう一度入力"
            required
          />
        </div>

        <button type="submit">新規登録</button>
      </form>

      <p>
        すでにアカウントをお持ちの方は
        <Link to="/login">ログイン</Link>
      </p>
    </div>
  );
};

export default Signup;
