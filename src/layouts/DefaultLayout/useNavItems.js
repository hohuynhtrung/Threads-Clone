import { Home, Search, Plus, Heart, User } from "lucide-react";
import { useSelector } from "react-redux";
import { ROUTES } from "@/constants/routes";

export default function useNavItems({ onCreate }) {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  return [
    {
      key: "home",
      to: ROUTES.HOME,
      icon: Home,
      labelKey: "nav.home",
      end: true,
    },
    { key: "search", to: ROUTES.SEARCH, icon: Search, labelKey: "Search" },
    { key: "create", icon: Plus, labelKey: "Create Post", onClick: onCreate },
    {
      key: "activity",
      to: ROUTES.ACTIVITY,
      icon: Heart,
      labelKey: "Activity",
      onClick: onCreate,
    },
    {
      key: "profile",
      to: isAuthenticated ? ROUTES.profile(user.username) : ROUTES.LOGIN,
      icon: User,
      labelKey: "Profile",
    },
  ];
}
