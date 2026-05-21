import { createBrowserRouter } from "react-router-dom";
import Home from "../dashboard/pages/Home.jsx";
import CompanyDetail from "../dashboard/pages/CompanyDetail.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import MainLayout from "./MainLayout.jsx";

const routes = createBrowserRouter([
  
  {
    path: "/",
    element: <MainLayout />,
    
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "home",
        element: <Home />,
      },

      {
        path: "company",
        element: <CompanyDetail />,
      },
    ],
  },

  {
    path: "*",
    element: <PageNotFound />,
  },
]);

export default routes;