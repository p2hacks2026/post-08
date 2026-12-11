import { useAppData } from "../../../contexts/AppDataContext";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const AuthPage = () => {
  const { projects, addProject } = useAppData();

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default AuthPage;