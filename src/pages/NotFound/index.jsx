import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="text-muted-foreground">{t("notFound.message")}</p>
      <Button asChild>
        <Link to={ROUTES.HOME}>{t("notFound.backHome")}</Link>
      </Button>
    </div>
  );
}

export default NotFound;
