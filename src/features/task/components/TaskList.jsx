import { useNavigate } from "react-router-dom";
import { useAppData } from "../../../contexts/AppDataContext";
import Grid from "@mui/material/Grid";
import TaskCard from "./TaskCard";
import "./TaskList.css";

const TaskList = () => {
  const { tasks } = useAppData();
  const navigate = useNavigate();

  const currentUserId = "user-001";

  // 自分が担当しているタスク
  const myTasks = tasks.filter((task) => task.assigneeId === currentUserId);

  // 募集中のタスク
  const availableTasks = tasks.filter((task) => task.assigneeId === null);

  // 完了済みタスク
  const completedTasks = tasks.filter((task) => task.status === "done");

  return (
    <div>
      <h1>タスク一覧</h1>

      {/* 自分のタスク */}
      <section>
        <h2>自分のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {myTasks
              .filter((task) => task.status !== "done")
              .map((task) => (
                <Grid size={6} key={task.taskId}>
                  <TaskCard task={task} />
                </Grid>
              ))}
          </Grid>
        </div>

        {myTasks.filter((task) => task.status !== "done").length === 0 && (
          <p>引き受けたタスクはありません。</p>
        )}
      </section>

      {/* 完了済みタスク */}
      <section>
        <h2>完了済みタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {completedTasks
              .filter((task) => task.assigneeId === currentUserId)
              .map((task) => (
                <Grid size={6} key={task.taskId}>
                  <TaskCard task={task} />
                </Grid>
              ))}
          </Grid>
        </div>

        {completedTasks.filter((task) => task.assigneeId === currentUserId)
          .length === 0 && <p>完了したタスクはありません。</p>}
      </section>

      {/* 募集中のタスク */}
      <section>
        <h2>募集中のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {availableTasks.map((task) => (
              <Grid size={6} key={task.taskId}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {availableTasks.length === 0 && <p>募集中のタスクはありません。</p>}
      </section>

      <button onClick={() => navigate("/project/list")}>戻る</button>
    </div>
  );
};

export default TaskList;
