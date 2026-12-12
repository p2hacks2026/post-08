import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import PasswordInput from "./PasswordInput";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    if (!email.trim() || !password) {
      return setError("メールとパスワードを入力してください");
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) return setError(error.message);

    const { data: member, error: memberError } = await supabase
      .from("member")
      .select("member_name")
      .eq("member_id", data.user.id)
      .maybeSingle();
    if (memberError) return setError(memberError.message);

    if (!member || member.member_name !== name.trim()) {
      await supabase.auth.signOut();
      return setError("ユーザー名が一致しません");
    }

    navigate("/mypage");
  };

  return (
    <div>
      <h1>ログイン</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="ユーザー名"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="メールアドレス"
      />
      <PasswordInput
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={login}>ログイン</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default Login;
