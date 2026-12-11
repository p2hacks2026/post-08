import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import ProjectCard from "./ProjectCard";
import "./ProjectList.css";

const ProjectList = () => {
  const navigate = useNavigate();

  const changePage = () => {
    navigate("/");
  };

  // プロジェクト情報
  const { projects } = useAppData();

  return (
    <div>
      <h1>プロジェクト一覧</h1>

      <div className="project-grid">
        <Grid container rowSpacing={1} columnSpacing={2}>
          {groups.map((group) => (
            <div
              key={group.groupId}
              onClick={() => navigate(`/group/${group.groupId}`)}
              style={{ cursor: "pointer" }}
            >
              <h2>{group.name}</h2>
              <p>メンバー：{group.members.join("、")}</p>
            </div>
          ))}

          <Grid size={6}>
            <div
              className="project-add"
              onClick={() => navigate("/project/add")}
            >
              <span>＋</span>
              <p>新しいプロジェクト</p>
            </div>
          </Grid>
        </Grid>
      </div>

      <button onClick={() => navigate("/group/list")}>グループ一覧</button>

      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default ProjectList;
