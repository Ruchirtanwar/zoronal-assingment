import { RouterProvider } from "react-router-dom";
import routes from "./app.routes.jsx";

const App = () => {
  return (
  <main className="min-h-screen">
      <RouterProvider router={routes} />
  </main>
  )
};

export default App;
