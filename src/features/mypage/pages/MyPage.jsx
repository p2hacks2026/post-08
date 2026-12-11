import { useState } from "react";
import { useAppData, CURRENT_USER_ID } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";
import MyPageEdit from "../components/MyPageEdit";

const MyPage = () => {
  const { projects, tasks } = useAppData();
  const navigate = useNavigate();

  const [isEditOpen, setIsEditOpen] = useState(false);

  const [profile, setProfile] = useState({
    userName: "ユーザー名",
    introduction: "",
    imageUrl: "",
  });

  const myProjects = projects.filter((project) =>
    project.memberIds?.includes(CURRENT_USER_ID),
  );

  const completedTasks = tasks.filter(
    (task) => task.assigneeId === CURRENT_USER_ID && task.status === "done",
  );

  const totalPoints = completedTasks.reduce(
    (total, task) => total + Number(task.points || 0),
    0,
  );

  const handleProfileSave = (newProfile) => {
    setProfile(newProfile);
    setIsEditOpen(false);
  };

  return (
    <div style={{ padding: "20px", paddingBottom: "90px" }}>
      <h1>マイページ</h1>

      {/* プロフィール */}
      <section style={{ textAlign: "center", margin: "30px 0" }}>
        <div
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            background: "#ddd",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "40px",
            overflow: "hidden",
          }}
        >
          {profile.imageUrl ? (
            <img
              src={profile.imageUrl}
              alt="プロフィール画像"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            "👤"
          )}
        </div>

        <h2>{profile.userName}</h2>
        <p>{profile.introduction}</p>

        <button onClick={() => setIsEditOpen(true)}>プロフィールを編集</button>
      </section>

      {/* 成績 */}
      <section style={{ display: "flex", gap: "15px" }}>
        <div style={statStyle}>
          <p>累積獲得ポイント</p>
          <h2>{totalPoints} pt</h2>
        </div>

        <div style={statStyle}>
          <p>タスク達成件数</p>
          <h2>{completedTasks.length} 件</h2>
        </div>
      </section>

      {/* プロジェクト一覧 */}
      <section style={{ marginTop: "35px" }}>
        <h2>参加プロジェクト</h2>

        {myProjects.length === 0 ? (
          <p>参加しているプロジェクトはありません。</p>
        ) : (
          myProjects.map((project) => (
            <div key={project.projectId} style={projectStyle}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <button onClick={() => navigate(`/project/${project.projectId}`)}>
                プロジェクトに入室
              </button>
            </div>
          ))
        )}

        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button onClick={() => navigate("/project/add")}>
            ＋ プロジェクト追加
          </button>

          <button onClick={() => navigate("/project/join")}>
            入室コードで参加
          </button>
        </div>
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

const statStyle = {
  flex: 1,
  background: "#f3f3f3",
  borderRadius: "10px",
  padding: "15px",
  textAlign: "center",
};

const projectStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "15px",
  marginTop: "15px",
};

export default MyPage;
