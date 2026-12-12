import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";

const TaskDetail = ({ taskId, onClose }) => {
  const navigate = useNavigate();

  //supabaseからタスクを取得するための状態
  const [task, setTask] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  //タスクと、ログインユーザーを読み込む
  const loadTask = async () => {
    setLoading(true);
    setError("");

    // ログイン中のユーザーIDを取得
    const { data: userData } = await supabase.auth.getUser();
    setCurrentUserId(userData?.user?.id ?? null);

    const { data, error: taskError } = await supabase
      .from("task")
      .select("*, creator:member!task_created_by_fkey(member_name)")
      .eq("task_id", taskId)
      .maybeSingle();

    if (taskError) setError(taskError.message);
    setTask(data);
    setLoading(false);
  };

  useEffect(() => {
    if (taskId) loadTask();
  }, [taskId]);

  const closeDetail = () => {
    if (onClose) {
      onClose();
    } else if (task) {
      navigate(`/group/${task.group_id}`);
    } else {
      navigate("/mypage");
    }
  };

  //引き受ける：担当者がいないタスクだけ、自分が担当して遂行中にする
  const handleAccept = async () => {
    setSubmitting(true);
    const { error: updateError } = await supabase
      .from("task")
      .update({
        assignee_id: currentUserId,
        status: "in_progress",
      })
      .eq("task_id", taskId)
      .is("assignee_id", null);

    setSubmitting(false);
    if (updateError) return setError(updateError.message);
    closeDetail();
  };

  //着手する：自分が担当の未着手タスクを、遂行中にする
  const handleStart = async () => {
    setSubmitting(true);
    const { error: updateError } = await supabase
      .from("task")
      .update({ status: "in_progress" })
      .eq("task_id", taskId)
      .eq("assignee_id", currentUserId)
      .eq("status", "not_started");

    setSubmitting(false);
    if (updateError) return setError(updateError.message);
    closeDetail();
  };

  const handleComplete = async () => {
    setSubmitting(true);
    const { error: updateError } = await supabase
      .from("task")
      .update({
        status: "done",
        completed_at: new Date().toISOString(),
      })
      .eq("task_id", taskId)
      .eq("assignee_id", currentUserId);

    setSubmitting(false);
    if (updateError) return setError(updateError.message);
    closeDetail();
  };

  //読み込み中・エラーの表示
  if (loading) {
    return <div className="task-detail-modal">読み込み中...</div>;
  }

  if (error) {
    return (
      <div className="task-detail-modal">
        <p>{error}</p>
        <button onClick={closeDetail}>閉じる</button>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="task-detail-modal">
        <h2>タスクが見つかりません</h2>
        <button onClick={closeDetail}>閉じる</button>
      </div>
    );
  }

  const isMyTask = task.assignee_id === currentUserId;
  const isCompleted = task.status === "done";

  //分単位の作業時間を、時間と分に分けて表示
  const hours = Math.floor((task.estimated_minutes ?? 0) / 60);
  const minutes = (task.estimated_minutes ?? 0) % 60;

  //重要度
  const importance = task.priority ?? 0;

  return (
    <div className="task-detail-modal">
      <h2>{task.title}</h2>

      {/*依頼者 */}
      <div className="task-detail-item">
        <h3>依頼者</h3>
        <p>{task.creator?.member_name || "依頼者不明"}</p>
      </div>

      <div className="task-detail-item">
        <h3>内容</h3>
        <p>{task.description || "説明はありません"}</p>
      </div>

      <div className="task-detail-item">
        <h3>想定作業時間</h3>
        <p>
          {hours}時間{minutes}分
        </p>
      </div>

      <div className="task-detail-item">
        <h3>期限</h3>
        <p>
          {task.due_date
            ? (() => {
                const [, month, day] = task.due_date.split("-").map(Number);
                return `${month}月${day}日`;
              })()
            : "未設定"}
        </p>
      </div>

      <div className="task-detail-item">
        <h3>重要度</h3>
        <p>
          {"★".repeat(importance)}
          {"☆".repeat(5 - importance)}
        </p>
      </div>

      <div className="task-detail-item">
        <h3>ポイント数</h3>
        <p>{task.points} pt</p>
      </div>

      <div className="task-detail-item">
        <h3>状態</h3>
        <p>
          {task.status === "not_started" && "未着手"}
          {task.status === "in_progress" && "遂行中"}
          {task.status === "done" && "完了"}
        </p>
      </div>

      <div className="task-detail-buttons">
        {isCompleted ? (
          <p>完了済み</p>
        ) : isMyTask ? (
          <>
            {/* 未着手のときだけ「着手する」を表示 */}
            {task.status === "not_started" && (
              <button
                className="task-start-button"
                onClick={handleStart}
                disabled={submitting}
              >
                いざ、成敗！
              </button>
            )}

            {/* 担当者は、未着手でも遂行中でも「完了」できる */}
            <button
              className="task-complete-button"
              onClick={handleComplete}
              disabled={submitting}
            >
              完了！
            </button>
          </>
        ) : task.assignee_id === null ? (
          <button
            className="task-accept-button"
            onClick={handleAccept}
            disabled={submitting}
          >
            漢気で引き受ける
          </button>
        ) : (
          <p>他のメンバーが遂行中</p>
        )}

        <button className="task-detail-close-button" onClick={closeDetail}>
          閉じる
        </button>
      </div>
    </div>
  );
};

export default TaskDetail;
