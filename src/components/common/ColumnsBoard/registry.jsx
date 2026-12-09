import { useSelector } from "react-redux";
import Activity from "@/pages/Activity";
import Home from "@/pages/Home";
import Insights from "@/pages/Insights";
import { ProfileContent } from "@/pages/Profile";
import Search from "@/pages/Search";

function ProfileColumn() {
  const username = useSelector((state) => state.auth.user?.username);
  if (!username) return null;
  return <ProfileContent key={username} name={username} />;
}

export const COLUMN_COMPONENTS = {
  home: Home,
  search: Search,
  activity: Activity,
  profile: ProfileColumn,
  insights: Insights,
};
