import {
  Archive,
  Bookmark,
  ChartNoAxesColumn,
  Ghost,
  Heart,
  Home,
  Search,
  Send,
  User,
} from "lucide-react";
import { useSelector } from "react-redux";
import { ROUTES } from "@/constants/routes";

export default function useSidebarItems() {
  const user = useSelector((state) => state.auth.user);

  const mainItems = [
    {
      key: "home",
      to: ROUTES.HOME,
      end: true,
      icon: Home,
      fillWhenActive: true,
      labelKey: "ForYou",
    },
    { key: "search", to: ROUTES.SEARCH, icon: Search, labelKey: "Search" },
    {
      key: "messages",
      to: ROUTES.MESSAGES,
      icon: Send,
      fillWhenActive: true,
      labelKey: "Messages",
    },
    {
      key: "activity",
      to: ROUTES.ACTIVITY,
      icon: Heart,
      labelKey: "Activity",
    },
    {
      key: "profile",
      to: user ? ROUTES.profile(user.username) : ROUTES.LOGIN,
      icon: User,
      labelKey: "Profile",
    },
    {
      key: "insights",
      to: ROUTES.INSIGHTS,
      icon: ChartNoAxesColumn,
      fillWhenActive: true,
      labelKey: "Insights",
    },
  ];

  const feedItems = [
    { key: "following", to: ROUTES.FOLLOWING, labelKey: "sidebar.following" },
    {
      key: "saved",
      to: ROUTES.SAVED,
      icon: Bookmark,
      fillWhenActive: true,
      labelKey: "sidebar.saved",
    },
    {
      key: "liked",
      to: ROUTES.LIKED,
      icon: Heart,
      fillWhenActive: true,
      labelKey: "sidebar.liked",
    },
    { key: "ghost", iconRight: Ghost, labelKey: "sidebar.ghostPosts" },
    { key: "archive", icon: Archive, labelKey: "sidebar.archive" },
  ];

  return { mainItems, feedItems };
}
