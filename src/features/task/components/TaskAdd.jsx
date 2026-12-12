import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TaskAdd.css";
import { supabase } from "../../../lib/supabase";

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const MINUTES = ["00", "15", "30", "45"];
const TaskAdd = ({ groupId, onClose }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [dueDate, setDueDate] = useState("");        // 日付（カレンダー）
  const [dueHour, setDueHour] = useState("");        // 時（空なら時刻なし）
  const [dueMinute, setDueMinute] = useState("00"); //分
  const [importance, setImportance] = useState(0);

  //担当者の状態とグループメンバーの状態を追加
  const [assigneeId, setAssigneeId] = useState("");
  const [members, setMembers] = useState([]); // [{ memberId, name }]
  const [currentUserId, setCurrentUserId] = useState(null);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  //ログインユーザーと、このグループのメンバーを読み込む
  useEffect(() => {
    const load = async () => {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData?.user?.id ?? null;
      setCurrentUserId(uid);
      setAssigneeId(""); //担当者なし

      const { data, error: loadError } = await supabase
        .from("group_members")
        .select("member_id, member:member_id(member_name)")
        .eq("group_id", groupId);

      if (loadError) {
        setError(loadError.message);
        return;
      }

      setMembers(
        (data ?? []).map((row) => ({
          memberId: row.member_id,
          name: row.member?.member_name || "メンバー",
        })),
      );
    };

    if (groupId) load();
  }, [groupId]);

  //合計分（estimated_minutes に保存する値）
  const totalMinutes = (Number(hours) || 0) * 60 + (Number(minutes) || 0);

  // ポイントを自動計算
  const points =
    totalMinutes > 0 && importance > 0
      ? Math.ceil(totalMinutes / 30) * importance
      : 0;
  if (!groupId) {
    return (
      <div className="task-add-page">
        <h1>タスク追加</h1>
        <p>グループが指定されていません。</p>
        <button
          onClick={() => navigate("/mypage")}
          className="task-cancel-button"
        >
          マイページに戻る
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const trimmedTitle = title.trim();
    //画面内のエラー表示にする
    if (!trimmedTitle) return setError("タイトルを入力してください。");
    if (totalMinutes <= 0) return setError("作業時間を入力してください。");
    if (Number(minutes) < 0 || Number(minutes) > 59) {
      return setError("分は0〜59の範囲で入力してください。");
    }
    if (importance === 0) return setError("重要度を選択してください。");

    if (dueHour && !dueDate) {
      return setError("時刻を入れる場合は、日付も入力してください。");
    }
    //ログイン中のユーザーを取得して、taskテーブルにinsert
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return setError("ログインしてください。");
    setSubmitting(true);

    const { error: insertError } = await supabase.from("task").insert({
      group_id: groupId,
      created_by: user.id,
      assignee_id: assigneeId || null,
      title: trimmedTitle,
      description,
      estimated_minutes: totalMinutes,
      due_date: dueDate || null,
      due_time: dueHour ? `${dueHour}:${dueMinute}` : null,
      priority: importance, // 重要度（1〜5）
      points,
      status: "not_started",
    });

    setSubmitting(false);

    if (insertError) return setError(insertError.message);

    if (onClose) {
      onClose();
    } else {
      navigate(`/group/${groupId}`);
    }
  };

  return (
    <div className="task-add-page">
      <h1>タスク追加</h1>

      <form className="task-add-form" onSubmit={handleSubmit}>
        <div className="task-add-field">
          <label>タイトル</label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="タスクのタイトル"
            required
          />
        </div>

        <div className="task-add-field">
          <label>内容</label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="タスクの詳細を入力してください"
            rows={4}
          />
        </div>

        <div className="task-add-field">
          <label>作業にかかる目安時間</label>

          <div className="task-time-inputs">
            <div>
              <input
                type="number"
                min="0"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="0"
              />
              <span>時間</span>
            </div>

            <div>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                placeholder="0"
              />
              <span>分</span>
            </div>
          </div>
        </div>

        {/* 期限 */}
        <div className="task-add-field">
          <label>期限（任意）</label>

          <div className="task-due-inputs">
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <div className="task-due-time">
              <select value={dueHour} onChange={(e) => setDueHour(e.target.value)}>
                <option value="">時</option>
                {HOURS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>

              <span>：</span>

              <select
                value={dueMinute}
                onChange={(e) => setDueMinute(e.target.value)}
                disabled={!dueHour}
              >
                {MINUTES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 重要度 */}
        <div className="task-add-field">
          <label>重要度</label>

          <div className="importance-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={star <= importance ? "selected" : ""}
                onClick={() => setImportance(star)}
                aria-label={`重要度 ${star}`}
                aria-pressed={star === importance}
              >
                ★
              </button>
            ))}
          </div>

          <p className="importance-description">
            {importance === 0
              ? "重要度を選択してください"
              : `重要度：${importance} / 5`}
          </p>
        </div>

        <div className="task-points-display">
          <span>獲得ポイント</span>

          <strong>{points} pt</strong>
        </div>

        {error && <p className="task-add-error">{error}</p>}

        <div className="task-add-buttons">
          <button
            type="submit"
            className="task-submit-button"
            disabled={submitting}
          >
            掲載する！
          </button>

          <button
            type="button"
            className="task-cancel-button"
            onClick={() => {
              if (onClose) {
                onClose();
              } else {
                navigate(`/group/${groupId}`);
              }
            }}
          >
            キャンセル
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskAdd;
