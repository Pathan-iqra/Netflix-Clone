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
  {
    /*const navigate = useNavigate();
  {
    useEffect(() => {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          console.log("Logged In");
          navigate("/");
        } else {
          console.log("Logged Out");
          navigate("/login");
        }
      });
    }, []);
  }*/
  }
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },

        {
          path: "login",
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
