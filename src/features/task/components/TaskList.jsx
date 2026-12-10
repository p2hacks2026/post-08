import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import "./TaskList.css";

const TaskList = () => {
  const navigate = useNavigate();

  const changePage = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>タスク一覧</h1>

      <div className="task-grid">
        <Grid container rowSpacing={1} columnSpacing={2}>
          <Grid size={6}>
            <div className="task-card">
              <h3>Task A</h3>
              <p>プロジェクトの説明</p>
            </div>
          </Grid>

          <Grid size={6}>
            <div className="task-card">
              <h3>Task B</h3>
              <p>プロジェクトの説明</p>
            </div>
          </Grid>

          <Grid size={6}>
            <div className="task-card">
              <h3>Task C</h3>
              <p>プロジェクトの説明</p>
            </div>
          </Grid>
        </Grid>
      </div>

      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default TaskList;
