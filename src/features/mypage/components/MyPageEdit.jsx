import { useState } from "react";
import "./MyPageEdit.css";

const MyPageEdit = ({ profile, onSave, onClose }) => {
  const [userName, setUserName] = useState(profile.userName);
  const [introduction, setIntroduction] = useState(profile.introduction);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      userName,
      introduction,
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
            <div className="mypage-edit-avatar">👤</div>
            <button type="button" className="image-change-button">
              画像を変更
            </button>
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
