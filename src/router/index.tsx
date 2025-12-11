import { createBrowserRouter } from "react-router-dom";
import App from "../pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorPage />, // Catches errors for the whole app
    children: [{ index: true, element: <App /> }],
  },
]);

export default router;
