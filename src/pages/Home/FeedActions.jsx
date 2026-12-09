import { SquarePlus, SquareUser } from "lucide-react";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import ColumnMenu from "@/components/common/ColumnMenu";
import { openCreatePost } from "@/store/slices/uiSlice";

const buttonClass =
  "hover:bg-accent/60 flex size-10 items-center justify-center rounded-full";

function FeedActions() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  return (
    <>
      <button
        type="button"
        aria-label={t("feed.customize")}
        title={t("feed.customize")}
        onClick={() => toast.info(t("common.comingSoon"))}
        className={buttonClass}
      >
        <SquareUser className="size-6" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        aria-label={t("nav.create")}
        title={t("nav.create")}
        onClick={() => dispatch(openCreatePost())}
        className={buttonClass}
      >
        <SquarePlus className="size-6" strokeWidth={1.75} />
      </button>
      <ColumnMenu columnKey="home" />
    </>
  );
}

export default FeedActions;
