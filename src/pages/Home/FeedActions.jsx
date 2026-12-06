import { CircleEllipsis, SquarePlus, SquareUser } from "lucide-react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { openCreatePost } from "@/store/slices/uiSlice";

function FeedActions() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const comingSoon = () => toast.info(t("common.comingSoon"));

  const actions = [
    {
      key: "customize",
      icon: SquareUser,
      labelKey: "feed.customize",
      onClick: comingSoon,
    },
    {
      key: "create",
      icon: SquarePlus,
      labelKey: "nav.create",
      onClick: () => dispatch(openCreatePost()),
    },
    {
      key: "more",
      icon: CircleEllipsis,
      labelKey: "nav.more",
      onClick: comingSoon,
    },
  ];

  return actions.map(({ key, icon: Icon, labelKey, onClick }) => (
    <button
      key={key}
      type="button"
      aria-label={t(labelKey)}
      title={t(labelKey)}
      onClick={onClick}
      className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
    >
      <Icon className="size-6" strokeWidth={1.75} />
    </button>
  ));
}

export default FeedActions;
