import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import "./GroupDetail.css";
import TaskAdd from "../../task/components/TaskAdd";
import TaskDetail from "../../task/components/TaskDetail";
import MemberAvatar from "../../../components/MemberAvatar";
import syuriken from "../../../assets/syuriken.png";

const colors = ["#9675A5", "#397BAA", "#568A79", "#C69B4C", "#B65F65"];

const GroupDetail = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();

  // ログイン中のユーザーID、グループ情報、メンバー一覧、タスク一覧などの状態を管理する
  const [currentUserId, setCurrentUserId] = useState(null);
  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [groupTasks, setGroupTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 画面の状態
  const [activeTab, setActiveTab] = useState("tasks");
  const [activeStatus, setActiveStatus] = useState("not_started");
  const [showTaskAdd, setShowTaskAdd] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [showMemberList, setShowMemberList] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  // データの読み込み
  const loadData = async () => {
    setLoading(true);
    setError("");

    // ログイン中のユーザーIDを取得
    const { data: userData } = await supabase.auth.getUser();
    setCurrentUserId(userData?.user?.id ?? null);

    // グループを1件取得（owner_id を含む：削除ボタンの表示判定に使う）
    const { data: groupData, error: groupError } = await supabase
      .from("groups")
      .select("group_id, group_name, invite_code, owner_id")
      .eq("group_id", groupId)
      .maybeSingle();

    if (groupError) {
      setError(groupError.message);
      setLoading(false);
      return;
    }
    setGroup(groupData);

    // メンバーを取得
    const { data: memberData, error: memberError } = await supabase
      .from("group_members")
      .select("member_id, member:member_id(member_name)")
      .eq("group_id", groupId);

    if (memberError) {
      setError(memberError.message);
      setLoading(false);
      return;
    }

    // 画面で使いやすい形に変換する
    const memberList = (memberData ?? []).map((row) => ({
      memberId: row.member_id,
      name: row.member?.member_name || "メンバー",
    }));
    setMembers(memberList);

    // タスクを取得
    const { data: taskData, error: taskError } = await supabase
      .from("task")
      .select("*")
      .eq("group_id", groupId)
      .order("due_date", { ascending: true });

    if (taskError) {
      setError(taskError.message);
      setLoading(false);
      return;
    }

    // メンバーIDから名前を引くためのマップを作成
    const nameById = Object.fromEntries(
      memberList.map((m) => [m.memberId, m.name]),
    );

    const tasks = (taskData ?? []).map((t) => ({
      ...t,
      taskId: t.task_id,
      assigneeId: t.assignee_id,
      assigneeName: nameById[t.assignee_id] || "担当者不明",
      createdById: t.created_by,
      createdByName: nameById[t.created_by] || "依頼者不明",
      hours: Math.floor((t.estimated_minutes ?? 0) / 60),
      minutes: (t.estimated_minutes ?? 0) % 60,
    }));

    setGroupTasks(tasks);
    setLoading(false);
  };

  // groupId が変わったら読み込み直す
  useEffect(() => {
    loadData();
  }, [groupId]);

  // 招待コードをコピーする
  const handleCopyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(group.invite_code);
      window.alert("招待コードをコピーしました！");
    } catch (error) {
      window.alert("コピーに失敗しました。");
    }
  };

  //グループを削除する（作成者だけがボタンを押せる）
  const handleDeleteGroup = async () => {
    const ok = window.confirm(
      `「${group.group_name}」を削除します。タスクやメンバー情報もすべて消え、元に戻せません。よろしいですか？`,
    );
    if (!ok) return;

    const { error: deleteError } = await supabase
      .from("groups")
      .delete()
      .eq("group_id", groupId);

    if (deleteError) {
      window.alert(deleteError.message);
      return;
    }

    navigate("/mypage");
  };

  // 読み込み中・見つからない場合の表示
  if (loading) {
    return <div className="group-detail">読み込み中...</div>;
  }

  if (error) {
    return (
      <div className="group-detail">
        <p>{error}</p>
        <button onClick={() => navigate("/mypage")}>マイページに戻る</button>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="group-detail">
        {/* ルーム*/}
        <h2>グループが見つかりません</h2>
        <button onClick={() => navigate("/mypage")}>マイページに戻る</button>
      </div>
    );
  }

  // タスクの状態ごとに分類
  const notStartedTasks = groupTasks.filter(
    (task) => task.status === "not_started",
  );

  const otherMemberTasks = groupTasks.filter(
    (task) =>
      task.status === "in_progress" && task.assigneeId !== currentUserId,
  );

  const myTasks = groupTasks.filter(
    (task) =>
      task.status === "in_progress" && task.assigneeId === currentUserId,
  );

  const statusTasks = {
    not_started: notStartedTasks,
    other: otherMemberTasks,
    mine: myTasks,
  };

  // メンバーごとの合計ポイント（完了したタスクの points の合計）
  const pointsOf = (memberId) =>
    groupTasks
      .filter((task) => task.assigneeId === memberId && task.status === "done")
      .reduce((total, task) => total + Number(task.points || 0), 0);

  // ランキング用データの作成
  const ranking = members
    .map((member, index) => {
      const completedTasks = groupTasks.filter(
        (task) => task.assigneeId === member.memberId && task.status === "done",
      );
      return {
        id: member.memberId,
        name: member.name,
        points: pointsOf(member.memberId),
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

  // 選択中のメンバーの名前とポイント
  const selectedMemberInfo = members.find((m) => m.memberId === selectedMember);

  return (
    <div className="group-detail">
      {/* グループヘッダー */}
      <header className="group-header">
        <h1>{group.group_name}</h1>

        <div className="group-members">
          {members.map((member) => (
            <button
              key={member.memberId}
              type="button"
              className="member-avatar-button"
              title={member.name}
              onClick={() => setShowMemberList(true)}
            >
              <MemberAvatar
                memberId={member.memberId}
                name={member.name}
                className="group-detail-avatar"
              />
            </button>
          ))}
        </div>

        {/* 招待コード・グループ削除 */}
        <div className="group-header-actions">
          {/* 招待コード */}
          <div className="group-invite-code">
            <span>招待コード</span>

            <div className="group-invite-code-content">
              <strong>{group.invite_code}</strong>

              <button
                type="button"
                className="invite-code-copy-button"
                onClick={handleCopyInviteCode}
                title="招待コードをコピー"
                aria-label="招待コードをコピー"
              >
                <ContentCopyIcon fontSize="small" />
              </button>
            </div>
          </div>

          {/* グループ削除ボタン */}
          {group.owner_id === currentUserId && (
            <button
              type="button"
              className="group-delete-button"
              onClick={handleDeleteGroup}
            >
              グループを削除
            </button>
          )}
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
                {members.map((member) => (
                  <div
                    className="member-modal-item"
                    key={member.memberId}
                    onClick={() => setSelectedMember(member.memberId)}
                  >
                    <MemberAvatar
                      className="task-creator-avatar"
                      memberId={member.memberId}
                      name={member.name}
                    />
                    <span>{member.name}</span>
                  </div>
                ))}
              </div>

              {/* メンバー詳細 */}
              {selectedMemberInfo && (
                <div className="member-detail">
                  <button
                    className="member-detail-back"
                    onClick={() => setSelectedMember(null)}
                  >
                    ← メンバー一覧に戻る
                  </button>

                  <MemberAvatar
                    memberId={selectedMemberInfo.memberId}
                    name={selectedMemberInfo.name}
                    className="member-detail-avatar"
                  />

                  <h3>{selectedMemberInfo.name}</h3>

                  <div className="member-total-points">
                    <span>合計ポイント</span>
                    <strong>{pointsOf(selectedMemberInfo.memberId)} pt</strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <div className="group-main-tabs">
        <button
          className={activeTab === "tasks" ? "active" : ""}
          onClick={() => setActiveTab("tasks")}
        >
          漢気掲示板
        </button>

        <button
          className={activeTab === "ranking" ? "active" : ""}
          onClick={() => setActiveTab("ranking")}
        >
          漢気ランキング
        </button>
      </div>

      {/* タスク一覧 */}
      {activeTab === "tasks" && (
        <section className="group-task-section">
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

          {/* スクロールするタスク一覧 */}
          <div className="group-task-scroll">
            <div className="group-task-grid">
              {statusTasks[activeStatus].length > 0 ? (
                statusTasks[activeStatus].map((task) => (
                  <button
                    key={task.taskId}
                    className="group-task-card"
                    onClick={() => setSelectedTaskId(task.taskId)}
                  >
                    <img
                      src={syuriken}
                      alt=""
                      className="group-task-syuriken"
                    />

                    <div className="group-task-card-header">
                      <MemberAvatar
                        memberId={task.createdById}
                        name={task.createdByName}
                        className="group-detail-avatar"
                      />

                      <div className="group-task-card-title">
                        <span className="group-task-creator">
                          {task.createdByName}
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

                    {task.assigneeId && (
                    <>
                      <span>担当者</span>
                      <span className="group-task-assignee">
                        <MemberAvatar
                          memberId={task.assigneeId}
                          name={task.assigneeName}
                          className="group-task-assignee-avatar"
                        />
                        {task.assigneeName}
                      </span>
                    </>
                  )}
                  </div>
                  </button>
                ))
              ) : (
                <p className="empty-task">該当するタスクはありません。</p>
              )}
            </div>
          </div>

          <button
            className="add-task-button"
            onClick={() => setShowTaskAdd(true)}
          >
            ＋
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
              groupId={group.group_id}
              onClose={() => {
                setShowTaskAdd(false);
                loadData();
              }}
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
              onClose={() => {
                setSelectedTaskId(null);
                loadData();
              }}
            />
          </div>
        </div>
      )}

      {/* ランキング */}
      {activeTab === "ranking" && (
        <section className="group-ranking-section">
          {ranking.map((member, index) => (
            <div className="group-ranking-card" key={member.id}>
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

export default GroupDetail;
