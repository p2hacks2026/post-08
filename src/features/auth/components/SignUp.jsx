import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import PasswordInput from "./PasswordInput";
const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const signUp = async () => {
    setError("");
    if (!name.trim() || !email.trim()) {
      return setError("名前・メールを入力してください");
    }
    if(password.length < 8 ||  !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      return setError("パスワードは8文字以上で、小文字・数字を含めてください");
    }

    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return setError(error.message);

    const { error: memberError } = await supabase
      .from("member")
      .upsert({ member_id: data.user.id, member_name: name.trim() });
    if (memberError) return setError(memberError.message);

    navigate("/mypage");
  };

  return (
    <div>
      <h1>新規登録</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="ユーザー名" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="メールアドレス" />
      <h3>パスワードは8文字以上で、大文字・小文字・数字を含めてください"</h3>
      <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={signUp}>登録する</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default SignUp;

