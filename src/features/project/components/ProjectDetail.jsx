import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate, useParams } from "react-router-dom";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const { projects } = useAppData();

  const navigate = useNavigate();
  const toProjectList = () => {
    navigate("/project/list");
  };

  const project = projects.find(
    (project) => project.projectId === Number(projectId),
  );

  return (
    <div>
      {project === undefined ? (
        <h1>プロジェクトが見つかりません</h1>
      ) : (
        <>
          <h1>プロジェクト詳細</h1>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <p>メンバー：{project.members.join("、")}</p>{" "}
          <p>開始日：{project.startDate}</p>
          <p>終了日：{project.finishDate}</p>
        </>
      )}

      <button onClick={() => navigate("/task/list")}>タスク一覧</button>
      <button onClick={toProjectList}>戻る</button>
    </div>
  );
};

export default ProjectDetail;
