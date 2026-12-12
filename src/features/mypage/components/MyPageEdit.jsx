import { useState } from "react";
import "./MyPageEdit.css";

// 画像の番号（public/zamu/zamu1.jpg 〜 zamu5.jpg）
const AVATAR_NUMBERS = [1,2,3,4,5,6,7,8,9,10,11,12];

const MyPageEdit = ({ profile, onSave, onClose }) => {
  const [userName, setUserName] = useState(profile.userName);
  const [introduction, setIntroduction] = useState(profile.introduction ?? "");
  const [avatarNo, setAvatarNo] = useState(profile.avatarNo ?? null);

  //アイコン候補を開いているかどうか
  const [isIconPickerOpen, setIsIconPickerOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ userName, introduction, avatarNo });
  };

  //候補を選んだら、そのアイコンにして一覧を閉じる
  const handleSelectAvatar = (no) => {
    setAvatarNo(no);
    setIsIconPickerOpen(false);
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
          <div className="mypage-edit-field">
            <label>アイコン</label>
            <div className="avatar-current">
              <button
                type="button"
                className="avatar-current-button"
                onClick={() => setIsIconPickerOpen((prev) => !prev)}
                aria-label="アイコンを変更"
                aria-expanded={isIconPickerOpen}
              >
                {avatarNo ? (
                  <img src={`/zamu/zamu${avatarNo}.jpg`} alt="現在のアイコン" />
                ) : (
                  <span className="avatar-current-empty">未設定</span>
                )}
                <span className="avatar-current-plus">＋</span>
              </button>
            </div>

            {/*5つの候補を表示 */}
            {isIconPickerOpen && (
              <div className="avatar-options">
                {AVATAR_NUMBERS.map((no) => (
                  <button
                    key={no}
                    type="button"
                    className={
                      avatarNo === no ? "avatar-option selected" : "avatar-option"
                    }
                    onClick={() => handleSelectAvatar(no)}
                    aria-label={`アイコン ${no}`}
                    aria-pressed={avatarNo === no}
                  >
                    <img src={`/zamu/zamu${no}.jpg`} alt={`アイコン ${no}`} />
                  </button>
                ))}
              </div>
            )}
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