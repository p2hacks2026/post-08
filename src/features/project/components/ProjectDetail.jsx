import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate, useParams } from "react-router-dom";
import TaskCard from "../../task/components/TaskCard";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const { projects, tasks } = useAppData();
  const navigate = useNavigate();

  const project = projects.find(
    (project) => project.projectId === Number(projectId),
  );

  // このプロジェクトに属するタスクだけを取得
  const projectTasks = tasks.filter(
    (task) => task.projectId === Number(projectId),
  );

  const notStartedTasks = projectTasks.filter(
    (task) => task.status === "not_started",
  );

  const inProgressTasks = projectTasks.filter(
    (task) => task.status === "in_progress",
  );

  const doneTasks = projectTasks.filter((task) => task.status === "done");

  if (!project) {
    return (
      <div>
        <h1>プロジェクトが見つかりません</h1>
        <button onClick={() => navigate("/project/list")}>
          プロジェクト一覧に戻る
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>プロジェクト詳細</h1>

      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <p>メンバー：{project.members.join("、")}</p>
      <p>開始日：{project.startDate}</p>
      <p>終了日：{project.finishDate}</p>

      <hr />

      <h2>タスク一覧</h2>

      <div className="project-task-list">
        <h2>Not started</h2>
        {notStartedTasks.length > 0 ? (
          notStartedTasks.map((task) => (
            <TaskCard key={task.taskId} task={task} />
          ))
        ) : (
          <p>タスクはありません</p>
        )}

        <h2>In progress</h2>
        {inProgressTasks.length > 0 ? (
          inProgressTasks.map((task) => (
            <TaskCard key={task.taskId} task={task} />
          ))
        ) : (
          <p>タスクはありません</p>
        )}

        <h2>Done</h2>
        {doneTasks.length > 0 ? (
          doneTasks.map((task) => <TaskCard key={task.taskId} task={task} />)
        ) : (
          <p>タスクはありません</p>
        )}
      </div>

      <button
        onClick={() => navigate(`/task/add?projectId=${project.projectId}`)}
      >
        ＋ タスクを追加
      </button>

      <button onClick={() => navigate("/task/list")}>タスク一覧</button>

      <button onClick={() => navigate("/project/list")}>戻る</button>
    </div>
  );
};

export default ProjectDetail;
