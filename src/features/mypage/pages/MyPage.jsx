import { useState } from "react";
import { useAppData, CURRENT_USER_ID } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";
import MyPageEdit from "../components/MyPageEdit";
import MemberAvatar from "../../../components/MemberAvatar";
import "./MyPage.css";

const MEMBER_COLORS = ["#ef3340", "#f2c500", "#35b83b", "#2638df", "#a719d2"];

// メンバーIDから色を決定する
// 同じメンバーは、どのルームでも同じ色になる
const getMemberColor = (memberId) => {
  const id = String(memberId);
  const hash = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);

  return MEMBER_COLORS[hash % MEMBER_COLORS.length];
};

const MyPage = () => {
  const { projects, tasks, profile, updateProfile } = useAppData();
  const navigate = useNavigate();

  const [isEditOpen, setIsEditOpen] = useState(false);

  // 自分が所属しているルーム
  const myProjects = projects.filter((project) =>
    project.memberIds?.includes(CURRENT_USER_ID),
  );

  // 自分が完了したタスク
  const completedTasks = tasks.filter(
    (task) => task.assigneeId === CURRENT_USER_ID && task.status === "done",
  );

  // 累計ポイント
  const totalPoints = completedTasks.reduce(
    (total, task) => total + Number(task.points || 0),
    0,
  );

  const handleProfileSave = (newProfile) => {
    updateProfile(newProfile);
    setIsEditOpen(false);
  };

  return (
    <div className="mypage-page">
      {/* ページタイトル */}
      <header className="mypage-heading">
        <h1>マイページ</h1>
      </header>

      {/* プロフィール */}
      <section className="mypage-profile">
        <button
          type="button"
          className="mypage-avatar"
          onClick={() => setIsEditOpen(true)}
          aria-label="プロフィールを編集"
        >
          {profile.imageUrl ? (
            <img src={profile.imageUrl} alt="プロフィール画像" />
          ) : (
            <span>{profile.userName.slice(0, 1) || "?"}</span>
          )}
        </button>

        <div className="mypage-profile-info">
          <div className="mypage-name-row">
            <h2>{profile.userName}</h2>

            <button
              type="button"
              className="mypage-edit-link"
              onClick={() => setIsEditOpen(true)}
            >
              <span aria-hidden="true">✎</span>
              プロフィールを編集
            </button>
          </div>

          {profile.introduction && <p>{profile.introduction}</p>}

          <div className="mypage-stats-inline">
            <span>
              累計貢献：
              <strong>{totalPoints}pt</strong>
            </span>

            <span>
              達成件数：
              <strong>{completedTasks.length}件</strong>
            </span>
          </div>
        </div>
      </section>

      {/* 参加ルーム */}
      <section className="mypage-project-section">
        <div className="mypage-section-heading">
          <h2>参加ルーム</h2>
          <span>{myProjects.length} rooms</span>
        </div>

        {myProjects.length === 0 ? (
          <div className="mypage-empty">
            <p>参加しているルームはありません。</p>
            <p>ルームを作成するか、招待コードで参加しましょう。</p>
          </div>
        ) : (
          <div className="mypage-project-grid">
            {myProjects.map((project) => {
              const members = project.memberIds ?? [];

              return (
                <button
                  type="button"
                  key={project.projectId}
                  className="mypage-project-card"
                  onClick={() => navigate(`/project/${project.projectId}`)}
                >
                  {/* 所属メンバー */}
                  <span
                    className="mypage-project-members"
                    aria-label={`所属メンバー ${members.length}人`}
                  >
                    {members.map((memberId, index) => (
                      <MemberAvatar
                        key={memberId}
                        memberId={memberId}
                        name={`メンバー ${index + 1}`}
                        className="room-card-avatar"
                      />
                    ))}
                  </span>

                  {/* ルーム名 */}
                  <span className="mypage-project-title">{project.title}</span>

                  {/* 説明 */}
                  {project.description && (
                    <span className="mypage-project-description">
                      {project.description}
                    </span>
                  )}

                  <span className="mypage-project-enter">ルームに入室 →</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ルーム操作 */}
      <section className="mypage-actions">
        <button
          type="button"
          className="mypage-primary-button"
          onClick={() => navigate("/project/join")}
        >
          ルーム入室
        </button>

        <button
          type="button"
          className="mypage-secondary-button"
          onClick={() => navigate("/project/add")}
        >
          ルーム作成
        </button>
      </section>

      {/* プロフィール編集ポップアップ */}
      {isEditOpen && (
        <MyPageEdit
          profile={profile}
          onSave={handleProfileSave}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </div>
  );
};

export default MyPage;
