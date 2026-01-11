import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import CounterPage from "./pages/CounterPage";

export const myRouter = createBrowserRouter([
    {
        path:"/",
        element: <Layout/>,
        children: [
            {
                path: "/",
                element: <Home/>,
            },
            {
                path: "/login",
                element: <LoginPage/>,
            },
            {
                path: "/pr",
                element: <ProfilePage/>,
            },
            {
                path: "/cr",
                element: <CounterPage/>,
            },
        ]
    }
])