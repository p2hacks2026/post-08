import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import "./TaskAdd.css";
import { supabase } from "../../../lib/supabase";

const TaskAdd = ({ projectId: projectIdProp, onClose }) => {
  const [searchParams] = useSearchParams();

  const projectId = projectIdProp ?? searchParams.get("projectId");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [importance, setImportance] = useState(0);

  const { projects, addTask } = useAppData();
  const navigate = useNavigate();

  // 対象プロジェクトを確認
  const project = projects.find((item) => item.projectId === Number(projectId));

  // ポイントを自動計算
  const totalMinutes = (Number(hours) || 0) * 60 + (Number(minutes) || 0);

  const points =
    totalMinutes > 0 && importance > 0
      ? Math.ceil(totalMinutes / 30) * importance
      : 0;

  // プロジェクトが指定されていない場合
  if (!project) {
    return (
      <div className="task-add-page">
        <h1>タスク追加</h1>
        <p>プロジェクトが指定されていません。</p>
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

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      alert("タイトルを入力してください。");
      return;
    }

    if (totalMinutes <= 0) {
      alert("作業時間を入力してください。");
      return;
    }

    if (Number(minutes) < 0 || Number(minutes) > 59) {
      alert("分は0〜59の範囲で入力してください。");
      return;
    }

    if (importance === 0) {
      alert("重要度を選択してください。");
      return;
    }

    // ログイン中のユーザー情報を取得
    const {
      data: { user },
    } = await supabase.auth.getUser();

    let createdBy = "user-001";
    let createdByName = "ユーザー名";

    if (user) {
      createdBy = user.id;

      const { data: member } = await supabase
        .from("member")
        .select("member_name")
        .eq("member_id", user.id)
        .maybeSingle();

      if (member) {
        createdByName = member.member_name;
      }
    }

    const newTask = {
      projectId: Number(projectId),
      createdBy,
      createdByName,
      title: trimmedTitle,
      description,
      hours: Number(hours) || 0,
      minutes: Number(minutes) || 0,
      dueDate: dueDate || null,
      importance,
      points,
    };

    addTask(newTask);

    if (onClose) {
      onClose();
    } else {
      navigate(`/project/${projectId}`);
    }
  };

  return (
    <div className="task-add-page">
      <h1>タスク追加</h1>

      <p>プロジェクト：{project.title}</p>

      <form className="task-add-form" onSubmit={handleSubmit}>
        {/* タイトル */}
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

        {/* 内容 */}
        <div className="task-add-field">
          <label>内容</label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="タスクの詳細を入力してください"
            rows={4}
          />
        </div>

        {/* 作業時間 */}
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

        {/* 期限（任意） */}
        <div className="task-add-field">
          <label>期限（任意）</label>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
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

        {/* ポイント */}
        <div className="task-points-display">
          <span>獲得ポイント（自動計算）</span>

          <strong>{points} pt</strong>

          <small>30分ごとの基本ポイント × 重要度</small>
        </div>

        {/* ボタン */}
        <div className="task-add-buttons">
          <button type="submit" className="task-submit-button">
            タスクを追加
          </button>

          <button
            type="button"
            className="task-cancel-button"
            onClick={() => {
              if (onClose) {
                onClose();
              } else {
                navigate(`/project/${projectId}`);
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
