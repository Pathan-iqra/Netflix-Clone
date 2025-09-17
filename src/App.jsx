import {
  createBrowserRouter,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import Home from "./Pages/Home/Home";
import AppLayout from "./Components/Layout/AppLayout";
import { Login } from "./Pages/Login/Login";
import { Player } from "./Pages/Player/Player";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { auth } from "./Firebase";

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "home",
          element: <Home />,
        },

        {
          path: "/",
          element: <Login />,
        },

        {
          path: "Player/:id",
          element: <Player />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
