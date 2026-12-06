import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

function AuthDivider({ className }) {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        "text-muted-foreground flex items-center justify-center gap-3 text-xs",
        className,
      )}
    >
      <span className="bg-border h-px w-9" />
      {t("auth.or")}
      <span className="bg-border h-px w-9" />
    </div>
  );
}

export default AuthDivider;
