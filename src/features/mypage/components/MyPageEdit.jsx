import { useRef, useState } from "react";
import "./MyPageEdit.css";

const MyPageEdit = ({ profile, onSave, onClose }) => {
  const [userName, setUserName] = useState(profile.userName);
  const [introduction, setIntroduction] = useState(profile.introduction);
  const [imageUrl, setImageUrl] = useState(profile.imageUrl || "");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("画像ファイルを選択してください。");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("画像サイズは2MB以下にしてください。");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImageUrl(reader.result);
      setError("");
    };

    reader.onerror = () => {
      setError("画像の読み込みに失敗しました。");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      userName,
      introduction,
      imageUrl,
    });
  };

  return (
    <div className="mypage-edit-overlay" onClick={onClose}>
      <div className="mypage-edit-modal" onClick={(e) => e.stopPropagation()}>
        <div className="mypage-edit-header">
          <h2>プロフィール編集</h2>
          <button type="button" className="mypage-edit-close" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mypage-edit-image">
            <div className="mypage-edit-avatar">
              {imageUrl ? <img src={imageUrl} alt="プロフィール画像" /> : "👤"}
            </div>

            <button
              type="button"
              className="image-change-button"
              onClick={() => fileInputRef.current?.click()}
            >
              画像を変更
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />

            {error && <p className="image-error">{error}</p>}
          </div>

          <div className="mypage-edit-field">
            <label htmlFor="userName">ユーザー名</label>
            <input
              id="userName"
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
              maxLength={20}
            />
          </div>

          <div className="mypage-edit-field">
            <label htmlFor="introduction">自己紹介</label>
            <textarea
              id="introduction"
              value={introduction}
              onChange={(e) => setIntroduction(e.target.value)}
              placeholder="自己紹介を入力してください"
              rows={4}
              maxLength={200}
            />
          </div>

          <div className="mypage-edit-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              キャンセル
            </button>
            <button type="submit" className="save-button">
              保存する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MyPageEdit;
