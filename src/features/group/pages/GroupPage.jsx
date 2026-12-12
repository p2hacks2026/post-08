import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const GroupPage = () => {
  const { Groups, addGroup } = useAppData();

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default GroupPage;
