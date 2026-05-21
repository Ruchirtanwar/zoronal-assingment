import { Outlet } from "react-router-dom";

import Navbar from "../dashboard/components/Navbar.jsx"
const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default MainLayout;