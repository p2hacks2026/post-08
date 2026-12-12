import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import "./GroupJoin.css";

const GroupJoin = () => {
  const [inviteCode, setInviteCode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    //招待コード：英大文字＋数字の8文字
    if (!/^[A-Z0-9]{8}$/.test(inviteCode)) {
      setError("8文字の招待コードを入力してください。");
      return;
    }

    setSubmitting(true);

    //グループ参加の関数を呼び出す
    const { data, error: rpcError } = await supabase.rpc("join_group", {
      p_code: inviteCode,
    });

    setSubmitting(false);

    if (rpcError) {
      setError(rpcError.message);
      return;
    }

    //参加成功したら、グループページに遷移
    navigate(`/group/${data}`);
  };

  return (
    <main className="group-join-page">
      <section className="group-join-card">
        <p className="group-join-eyebrow">JOIN GROUP</p>

        {/* supabaseではグループ、テキストはルーム*/}
        <h1 className="group-join-title">ルームに参加</h1>

        <p className="group-join-description">
          共有された8文字の招待コードを入力してください。
        </p>

        <form className="group-join-form" onSubmit={handleSubmit}>
          <input
            className="group-join-input"
            type="text"
            maxLength={8}
            value={inviteCode}
            onChange={(event) => {
              //英数字だけ・大文字にそろえ、8文字まで
              const cleaned = event.target.value
                .replace(/[^a-zA-Z0-9]/g, "")
                .toUpperCase()
                .slice(0, 8);
              setInviteCode(cleaned);
              setError("");
            }}
            placeholder="A1B2C3D4"
            aria-label="8文字の招待コード"
            required
          />

          {error && (
            <p className="group-join-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="group-join-button group-join-button-primary"
            type="submit"
            disabled={inviteCode.length !== 8 || submitting}
          >
            {submitting ? "確認中..." : "参加する"}
          </button>
        </form>

        <button
          className="group-join-button group-join-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          マイページに戻る
        </button>
      </section>
    </main>
  );
};

export default GroupJoin;