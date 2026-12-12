import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";

const TaskDetail = ({ taskId, onClose }) => {
  const navigate = useNavigate();

  // タスクの詳細を表示するための状態
  const [task, setTask] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // タスクと、ログインユーザーを読み込む

  const loadTask = async () => {
    setLoading(true);
    setError("");

    //ログイン中のユーザーIDを取得
    const { data: userData } = await supabase.auth.getUser();
    setCurrentUserId(userData?.user?.id ?? null);

    const { data, error: taskError } = await supabase
      .from("task")
      .select("*, creator:member!task_created_by_fkey(member_name), assignee:member!task_assignee_id_fkey(member_name)",)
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

  // 引き受ける：担当者がいない、かつ自分が掲載したものではないタスクだけ
  // 自分が担当して遂行中にする
  const handleAccept = async () => {
    setSubmitting(true);
    const { data, error: updateError } = await supabase
      .from("task")
      .update({ assignee_id: currentUserId, status: "in_progress" })
      .eq("task_id", taskId)
      .is("assignee_id", null)
      .neq("created_by", currentUserId)
      .select(); 

    setSubmitting(false);
    if (updateError) return setError(updateError.message);

    //0件のとき条件に合わなかったことを表示する
    if (!data || data.length === 0) {
      return setError(
        "引き受けできませんでした。すでに担当者がいるか、権限を確認してください。",
      );
    }
    closeDetail();
  };

  // 着手する：自分が担当の未着手タスクを、遂行中にする
  const handleStart = async () => {
    setSubmitting(true);
    const { data, error: updateError } = await supabase
      .from("task")
      .update({ status: "in_progress" })
      .eq("task_id", taskId)
      .eq("assignee_id", currentUserId)
      .eq("status", "not_started")
      .select();

    setSubmitting(false);
    if (updateError) return setError(updateError.message);

    //0件のとき条件に合わなかったことを表示する
    if (!data || data.length === 0) {
      return setError("着手できませんでした。担当者や状態を確認してください。");
    }
    closeDetail();
  };

  // 完了する：自分が担当のタスクを完了にし、完了日時を入れる
  const handleComplete = async () => {
    setSubmitting(true);
    const { data, error: updateError } = await supabase
      .from("task")
      .update({
        status: "done",
        completed_at: new Date().toISOString(),
      })
      .eq("task_id", taskId)
      .eq("assignee_id", currentUserId)
      .select();

    setSubmitting(false);
    if (updateError) return setError(updateError.message);

    //0件のとき条件に合わなかったことを表示する 
    if (!data || data.length === 0) {
      return setError("完了できませんでした。担当者を確認してください。");
    }
    closeDetail();
  };

  // タスクを削除する（掲載者:未着手のタスクだけ）
  const handleDelete = async () => {
    const ok = window.confirm("このタスクを削除します。元に戻せません。よろしいですか？");
    if (!ok) return;

    setSubmitting(true);
    const { data, error: deleteError } = await supabase
      .from("task")
      .delete()
      .eq("task_id", taskId)
      .eq("created_by", currentUserId)
      .eq("status", "not_started")
      .select();

    setSubmitting(false);
    if (deleteError) return setError(deleteError.message);

    if (!data || data.length === 0) {
      return setError("削除できませんでした。掲載者か、未着手かを確認してください。");
    }
    closeDetail();
  };

  // 読み込み中・エラー・タスクが見つからなかった時の表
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

  // 分単位の作業時間を、時間と分に分けて表示
  const hours = Math.floor((task.estimated_minutes ?? 0) / 60);
  const minutes = (task.estimated_minutes ?? 0) % 60;

  // 重要度
  const importance = task.priority ?? 0;

  return (
    <div className="task-detail-modal">
      <h2>{task.title}</h2>

      {/* 依頼者 */}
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
                // 【追加】時刻があれば「HH:MM」で表示（DB は "HH:MM:SS" で返る）
                const time = task.due_time ? ` ${task.due_time.slice(0, 5)}` : "";
                return `${month}月${day}日${time}`;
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
          task.created_by === currentUserId ? (
            <p>あなたが掲載したタスクです。他のメンバーの引き受けを待っています。</p>
          ) : (
            <button
              className="task-accept-button"
              onClick={handleAccept}
              disabled={submitting}
            >
              漢気で引き受ける
            </button>
          )
        ) : (
          <h2>
            {task.assignee?.member_name ?? "他のメンバー"}が
            {task.status === "in_progress" ? "遂行中" : "担当中"}
          </h2>
        )}
        {/*掲載者だけ、未着手のタスクを削除できる */}
        {task.created_by === currentUserId && task.status === "not_started" && (
          <button
            className="task-delete-button"
            onClick={handleDelete}
            disabled={submitting}
          >
            タスクを削除
          </button>
        )}

        <button className="task-detail-close-button" onClick={closeDetail}>
          閉じる
        </button>
      </div>
    </div>
  );
};

export default TaskDetail;