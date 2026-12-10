import { useState } from "react";
import { Outlet } from "react-router-dom";

const ProjectPage = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "卒業研究アプリ開発",
      description: "AIを活用した英会話支援アプリを開発する",
      members: ["田中", "佐藤", "鈴木"],
      startDate: "2026-10-01",
      finishDate: "2027-02-15",
    },
    {
      id: 2,
      title: "Webサービス制作",
      description: "Reactを使用してタスク管理Webアプリを制作する",
      members: ["山田", "高橋"],
      startDate: "2026-11-01",
      finishDate: "2027-01-31",
    },
    {
      id: 3,
      title: "学園祭イベント企画",
      description: "学園祭で実施するイベントの企画・準備・運営を行う",
      members: ["伊藤", "渡辺", "小林", "加藤"],
      startDate: "2026-09-15",
      finishDate: "2026-12-20",
    },
  ]);

  const addProject = (newProject) => {
    setProjects((prevProjects) => [...prevProjects, newProject]);
  };

  return (
    <div>
      <Outlet context={{ projects, addProject }} />
    </div>
  );
};

export default ProjectPage;
