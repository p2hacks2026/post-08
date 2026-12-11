import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import "./Layout.css";

const Layout = () => {
  const location = useLocation();

  const hideFooterPaths = [
    "/",
    "/project/list",
    "/project/add",
    "/auth/login",
    "/auth/signup",
  ];

  const showFooter = !hideFooterPaths.includes(location.pathname);

  return (
    <>
      <main className="main-content">
        <Outlet />
      </main>

      {showFooter && <Footer />}
    </>
  );
};

export default Layout;
