import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
// CSS ファイルがある場合のみ有効にしてください
import "./GroupAdd.css";

const GroupAdd = () => {
  const [title, setTitle] = useState("");
  const [createdGroup, setCreatedGroup] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // グループ作成処理
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    const { data, error } = await supabase
      .from("groups")
      .insert({ group_name: trimmedTitle })
      .select()
      .single();

    if (error) return setError(error.message);
    setCreatedGroup(data);
  };

  const handleCopyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(createdGroup.invite_code);
      window.alert("招待コードをコピーしました。");
    } catch {
      window.alert(
        "コピーできませんでした。招待コードを手動でコピーしてください。",
      );
    }
  };

  if (createdGroup) {
    return (
      <main className="group-add-page">
        <section className="group-add-card group-add-complete">
          <div className="group-add-complete-mark" aria-hidden="true">
            ✓
          </div>
          <p className="group-add-eyebrow">GROUP CREATED</p>
          <h1 className="group-add-title">グループを作成しました</h1>
          <p className="group-add-description">
            以下の招待コードを共有すると、他のメンバーが参加できます。
          </p>

          <div className="group-invite-code-card">
            <p className="group-invite-group-name">{createdGroup.group_name}</p>
            <p className="group-invite-label">招待コード</p>
            <p className="group-invite-code">{createdGroup.invite_code}</p>
            <button
              className="group-add-button group-add-button-primary group-copy-button"
              type="button"
              onClick={handleCopyInviteCode}
            >
              コードをコピー
            </button>
          </div>

          <button
            className="group-add-button group-add-button-secondary"
            type="button"
            onClick={() => navigate("/mypage")}
          >
            マイページへ戻る
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="group-add-page">
      <section className="group-add-card">
        <p className="group-add-eyebrow">NEW GROUP</p>
        <h1 className="group-add-title">グループを作成</h1>
        <p className="group-add-description">
          一緒に取り組むグループを作成しましょう。
        </p>

        <form className="group-add-form" onSubmit={handleSubmit}>
          <div className="group-add-field">
            <label htmlFor="group-title">グループ名</label>
            <input
              id="group-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="例：かにかまどん,漢気"
              maxLength={50}
              required
            />
          </div>

          {error && <p className="group-add-error">{error}</p>}

          <button
            className="group-add-button group-add-button-primary"
            type="submit"
            disabled={!title.trim()}
          >
            グループを作成
          </button>
        </form>

        <button
          className="group-add-button group-add-button-text"
          type="button"
          onClick={() => navigate("/mypage")}
        >
          戻る
        </button>
      </section>
    </main>
  );
};

export default GroupAdd;
