import { useAppData } from "../../../contexts/AppDataContext";
import { useNavigate } from "react-router-dom";
import Grid from "@mui/material/Grid";
import GroupCard from "./GroupCard";
import "./GroupList.css";

const GroupList = () => {
  const navigate = useNavigate();

  const changePage = () => {
    navigate("/");
  };

  // プロジェクト情報
  const { Groups } = useAppData();

  return (
    <div>
      <h1>プロジェクト一覧</h1>

      <div className="group-grid">
        <Grid container rowSpacing={1} columnSpacing={2}>
          {Groups.map((group) => (
            <Grid size={6} key={group.groupId}>
              <groupCard
                id={group.groupId}
                title={group.title}
                description={group.description}
              />
            </Grid>
          ))}

          <Grid size={6}>
            <div className="group-add" onClick={() => navigate("/group/add")}>
              <span>＋</span>
              <p>新しいプロジェクト</p>
            </div>
          </Grid>
        </Grid>
      </div>

      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default GroupList;
