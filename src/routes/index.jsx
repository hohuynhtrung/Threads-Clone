import { useRoutes } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import DefaultLayout from "@/layouts/DefaultLayout";
import AuthLayout from "@/layouts/AuthLayout";
import PrivateRoute from "@/routes/PrivateRoute";
import GuestRoute from "@/routes/GuestRoute";
import HomeRoute from "@/routes/HomeRoute";
import Search from "@/pages/Search";
import Activity from "@/pages/Activity";
import Profile from "@/pages/Profile";
import PostDetail from "@/pages/PostDetail";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import NotFound from "@/pages/NotFound";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Liked from "@/pages/Liked";
import Saved from "@/pages/Saved";
import Insights from "@/pages/Insights";
import Messages from "@/pages/Messages";
import Embed from "@/pages/Embed";
import Settings from "@/pages/Settings";
import Following from "@/pages/Following";
import MediaViewer from "@/pages/MediaViewer";

const routes = [
  {
    element: <DefaultLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomeRoute /> },
      { path: ROUTES.SEARCH, element: <Search /> },
      { path: "/:username", element: <Profile /> },
      { path: "/:username/post/:postId", element: <PostDetail /> },
      { path: "/embed/:username/post/:postId", element: <Embed /> },
      { path: "/:username/post/:postId/media", element: <MediaViewer /> },
      {
        element: <PrivateRoute />,
        children: [
          { path: ROUTES.MESSAGES, element: <Messages /> },
          { path: ROUTES.ACTIVITY, element: <Activity /> },
          { path: ROUTES.INSIGHTS, element: <Insights /> },
          { path: ROUTES.LIKED, element: <Liked /> },
          { path: ROUTES.SAVED, element: <Saved /> },
          { path: ROUTES.SETTINGS, element: <Settings /> },
          { path: ROUTES.FOLLOWING, element: <Following /> },
        ],
      },
    ],
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.LOGIN, element: <Login /> },
          { path: ROUTES.REGISTER, element: <Register /> },
          { path: ROUTES.FORGOT_PASSWORD, element: <ForgotPassword /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: ROUTES.RESET_PASSWORD, element: <ResetPassword /> }],
  },
  { path: "*", element: <NotFound /> },
];

function AppRoutes() {
  return useRoutes(routes);
}

export default AppRoutes;
