import { useOutletContext, useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import TaskCard from "./TaskCard";
import "./TaskList.css";

const TaskList = () => {
  const { tasks } = useOutletContext();
  const navigate = useNavigate();

  return (
    <div>
      <h1>タスク一覧</h1>

      <div className="task-grid">
        <Grid container rowSpacing={1} columnSpacing={2}>
          {tasks.map((task) => (
            <Grid size={6} key={task.id}>
              <TaskCard task={task} />
            </Grid>
          ))}
        </Grid>
      </div>

      <button onClick={() => navigate("/project/list")}>戻る</button>
    </div>
  );
};

export default TaskList;
