import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppData, CURRENT_USER_ID } from "../../../contexts/AppDataContext";
import "./ProjectDetail.css";
import TaskAdd from "../../task/components/TaskAdd";
import TaskDetail from "../../task/components/TaskDetail";
import MemberAvatar from "../../../components/MemberAvatar";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const { projects, tasks, profile } = useAppData();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("tasks");
  const [activeStatus, setActiveStatus] = useState("not_started");
  const [showTaskAdd, setShowTaskAdd] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [showMemberList, setShowMemberList] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const project = projects.find((item) => item.projectId === Number(projectId));

  if (!project) {
    return (
      <div className="project-detail">
        <h2>プロジェクトが見つかりません</h2>
        <button onClick={() => navigate("/mypage")}>マイページに戻る</button>
      </div>
    );
  }

  // このプロジェクトのタスク
  const projectTasks = tasks.filter(
    (task) => task.projectId === Number(projectId),
  );

  // タスクの状態ごとに分類
  const notStartedTasks = projectTasks.filter(
    (task) => task.status === "not_started",
  );

  const otherMemberTasks = projectTasks.filter(
    (task) =>
      task.status === "in_progress" && task.assigneeId !== CURRENT_USER_ID,
  );

  const myTasks = projectTasks.filter(
    (task) =>
      task.status === "in_progress" && task.assigneeId === CURRENT_USER_ID,
  );

  const statusTasks = {
    not_started: notStartedTasks,
    other: otherMemberTasks,
    mine: myTasks,
  };

  // プロジェクトのメンバーIDを基準に一覧を作成
  // memberIds がない場合は自分だけを表示
  const projectMemberIds = project.memberIds?.length
    ? project.memberIds
    : [CURRENT_USER_ID];

  // メンバー名を取得
  const memberNames = projectMemberIds.map((memberId, index) => {
    if (memberId === CURRENT_USER_ID) {
      return profile.userName || "自分";
    }

    return project.members?.[index] || `メンバー${index + 1}`;
  });

  const colors = ["#9675A5", "#397BAA", "#568A79", "#C69B4C", "#B65F65"];

  // ランキング用データ
  const ranking = memberNames
    .map((name, index) => {
      const memberId =
        projectMemberIds[index] === CURRENT_USER_ID
          ? CURRENT_USER_ID
          : projectMemberIds[index];

      const completedTasks = projectTasks.filter(
        (task) => task.assigneeId === memberId && task.status === "done",
      );

      const points = completedTasks.reduce(
        (total, task) => total + Number(task.points || 0),
        0,
      );

      return {
        id: memberId,
        name,
        points,
        completedCount: completedTasks.length,
        color: colors[index % colors.length],
      };
    })
    .sort((a, b) => b.points - a.points || b.completedCount - a.completedCount)
    .slice(0, 3);

  const statusOptions = [
    { id: "not_started", label: "未着手" },
    { id: "other", label: "仲間が遂行中" },
    { id: "mine", label: "遂行中" },
  ];

  return (
    <div className="project-detail">
      {/* プロジェクトヘッダー */}
      <header className="project-header">
        <h1>{project.title}</h1>

        <div className="project-members">
          {projectMemberIds.map((memberId, index) => (
            <button
              key={memberId}
              type="button"
              className="member-avatar-button"
              title={memberNames[index]}
              onClick={() => setShowMemberList(true)}
            >
              <MemberAvatar
                memberId={memberId}
                name={memberNames[index]}
                className="project-detail-avatar"
              />
            </button>
          ))}
        </div>

        {/* メンバー一覧 */}
        {showMemberList && (
          <div
            className="member-modal-overlay"
            onClick={() => {
              setShowMemberList(false);
              setSelectedMember(null);
            }}
          >
            <div className="member-modal" onClick={(e) => e.stopPropagation()}>
              <div className="member-modal-header">
                <h3>メンバー一覧</h3>
                <button
                  onClick={() => {
                    setShowMemberList(false);
                    setSelectedMember(null);
                  }}
                >
                  ×
                </button>
              </div>

              <div className="member-modal-list">
                {projectMemberIds.map((memberId, index) => (
                  <div
                    className="member-modal-item"
                    key={memberId}
                    onClick={() => setSelectedMember(memberId)}
                  >
                    <MemberAvatar
                      memberId={memberId}
                      name={memberNames[index]}
                    />
                    <span>{memberNames[index]}</span>
                  </div>
                ))}
              </div>

              {/* メンバー詳細 */}
              {selectedMember && (
                <div className="member-detail">
                  <button
                    className="member-detail-back"
                    onClick={() => setSelectedMember(null)}
                  >
                    ← メンバー一覧に戻る
                  </button>

                  <MemberAvatar
                    memberId={selectedMember}
                    name={memberNames[projectMemberIds.indexOf(selectedMember)]}
                    className="member-detail-avatar"
                  />

                  <h3>
                    {memberNames[projectMemberIds.indexOf(selectedMember)]}
                  </h3>

                  <div className="member-total-points">
                    <span>合計ポイント</span>
                    <strong>125 pt</strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* メインタブ */}
      <div className="project-main-tabs">
        <button
          className={activeTab === "tasks" ? "active" : ""}
          onClick={() => setActiveTab("tasks")}
        >
          タスク一覧
        </button>

        <button
          className={activeTab === "ranking" ? "active" : ""}
          onClick={() => setActiveTab("ranking")}
        >
          ランキング
        </button>
      </div>

      {/* タスク一覧 */}
      {activeTab === "tasks" && (
        <section className="project-task-section">
          <div className="task-status-tabs">
            {statusOptions.map((status) => (
              <button
                key={status.id}
                className={activeStatus === status.id ? "active" : ""}
                onClick={() => setActiveStatus(status.id)}
              >
                {status.label}
              </button>
            ))}
          </div>

          <div className="project-task-grid">
            {statusTasks[activeStatus].length > 0 ? (
              statusTasks[activeStatus].map((task) => (
                <button
                  key={task.taskId}
                  className="project-task-card"
                  onClick={() => setSelectedTaskId(task.taskId)}
                >
                  <div className="project-task-card-header">
                    <div className="task-card-avatar">👤</div>

                    <div className="project-task-card-title">
                      <span className="project-task-creator">
                        {task.createdByName || "依頼者不明"}
                      </span>

                      <h3>{task.title}</h3>
                    </div>
                  </div>

                  <p className="task-description">
                    {task.description || "説明はありません"}
                  </p>

                  <div className="task-card-info">
                    <span>予想所要時間</span>
                    <span>
                      {task.hours}時間{task.minutes}分
                    </span>
                    <span>獲得ポイント</span>
                    <span>{task.points} pt</span>
                  </div>
                </button>
              ))
            ) : (
              <p className="empty-task">該当するタスクはありません。</p>
            )}
          </div>

          <button
            className="add-task-button"
            onClick={() => setShowTaskAdd(true)}
          >
            ＋ タスク追加
          </button>
        </section>
      )}

      {/* タスク追加ポップアップ */}
      {showTaskAdd && (
        <div className="modal-overlay" onClick={() => setShowTaskAdd(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setShowTaskAdd(false)}
            >
              ×
            </button>

            <TaskAdd
              projectId={project.projectId}
              onClose={() => setShowTaskAdd(false)}
            />
          </div>
        </div>
      )}

      {/* タスク詳細ポップアップ */}
      {selectedTaskId !== null && (
        <div className="modal-overlay" onClick={() => setSelectedTaskId(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedTaskId(null)}
            >
              ×
            </button>

            <TaskDetail
              taskId={selectedTaskId}
              onClose={() => setSelectedTaskId(null)}
            />
          </div>
        </div>
      )}

      {/* ランキング */}
      {activeTab === "ranking" && (
        <section className="project-ranking-section">
          {ranking.map((member, index) => (
            <div className="project-ranking-card" key={member.id}>
              <div className="ranking-position">{index + 1}位</div>

              <div className="ranking-avatar">
                <MemberAvatar
                  memberId={member.id}
                  name={member.name}
                  className="ranking-avatar-icon"
                />
              </div>

              <div className="ranking-member-info">
                <h3>{member.name}</h3>

                <div className="ranking-stats">
                  <div>
                    <strong>{member.points}</strong>
                    <span>pt</span>
                  </div>

                  <div>
                    <strong>{member.completedCount}</strong>
                    <span>件</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {ranking.length === 0 && <p>ランキングデータがありません。</p>}
        </section>
      )}
    </div>
  );
};

export default ProjectDetail;
