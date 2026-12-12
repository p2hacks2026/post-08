import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";

import { supabase } from "../../../lib/supabase";

import "./Auth.css";

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // ① 名前とメールを確認して、コードを送る
  const sendCode = async () => {
    setError("");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true },
    });
    if (error) return setError(error.message);
    setSent(true);
  };

  // ② コードを確認して、member に名前を保存する
  const verify = async () => {
    setError("");
    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: "email",
    });
    if (error) return setError(error.message);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error: memberError } = await supabase
      .from("member")
      .upsert({ member_id: user.id, member_name: name });
    if (memberError) return setError(memberError.message);

    navigate("/");
  };

  if (!sent) {
    return (
      <div>
        <h1>登録</h1>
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
        <button onClick={sendCode}>コードを送る</button>
        {error && <p>{error}</p>}
      </div>
    );
  }

  return (
    <div>
      <h1>登録</h1>
      <p>{email} に届いたコードを入力してください</p>
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="確認コード"
      />
      <button onClick={verify}>登録する</button>
      <button onClick={() => setSent(false)}>入れ直す</button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default SignUp;
