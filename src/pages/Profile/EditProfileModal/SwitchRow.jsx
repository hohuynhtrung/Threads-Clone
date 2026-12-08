import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";

function SwitchRow({ label, description }) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between gap-4 border-b py-3">
      <div>
        <p className="text-[13px] font-semibold">{label}</p>
        {description && (
          <p className="text-muted-foreground mt-1 text-xs">{description}</p>
        )}
      </div>
      <Switch
        checked
        onCheckedChange={() => toast.info(t("common.comingSoon"))}
        aria-label={label}
      />
    </div>
  );
}

export default SwitchRow;
