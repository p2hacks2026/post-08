import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 今は画面だけなので、ログイン処理は行わない
    navigate("/");
  };

  return (
    <div className="login-page">
      <h1>ログイン</h1>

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

        <button type="submit">ログイン</button>

        <p>
          アカウントをお持ちでない方は
          <Link to="/auth/signup">新規登録</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
