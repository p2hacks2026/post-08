import { useOutletContext, useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import TaskCard from "./TaskCard";
import "./TaskList.css";

const TaskList = () => {
  const { tasks, myTasks, completedTasks } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div>
      <h1>タスク一覧</h1>

      {/* 自分のタスク */}
      <section>
        <h2>自分のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {myTasks.map((task) => (
              <Grid size={6} key={task.id}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {myTasks.length === 0 && <p>引き受けたタスクはありません。</p>}
      </section>

      {/* 完了済みタスク 
      <section>
        <h2>完了済みタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {completedTasks.map((task) => (
              <Grid size={6} key={task.id}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {completedTasks.length === 0 && <p>完了したタスクはありません。</p>}
      </section>
      */}

      {/* 募集中のタスク */}
      <section>
        <h2>募集中のタスク</h2>

        <div className="task-grid">
          <Grid container rowSpacing={1} columnSpacing={2}>
            {tasks.map((task) => (
              <Grid size={6} key={task.id}>
                <TaskCard task={task} />
              </Grid>
            ))}
          </Grid>
        </div>

        {tasks.length === 0 && <p>募集中のタスクはありません。</p>}
      </section>

      <button onClick={() => navigate("/project/list")}>戻る</button>
    </div>
  );
};

export default TaskList;
