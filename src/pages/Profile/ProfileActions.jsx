import { CircleEllipsis, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";

function ProfileActions() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const buttonClass =
    "hover:bg-accent/60 flex size-10 items-center justify-center rounded-full";

  return (
    <>
      <button
        type="button"
        aria-label={t("Search")}
        onClick={() => navigate(ROUTES.SEARCH)}
        className={buttonClass}
      >
        <Search className="size-6" strokeWidth={1.75} />
      </button>
      <button
        type="button"
        aria-label={t("nav.more")}
        onClick={() => toast.info(t("common.comingSoon"))}
        className={buttonClass}
      >
        <CircleEllipsis className="size-6" strokeWidth={1.75} />
      </button>
    </>
  );
}

export default ProfileActions;
