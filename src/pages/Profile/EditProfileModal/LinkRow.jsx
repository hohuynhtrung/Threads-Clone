import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

function LinkRow({ label, placeholder }) {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={() => toast.info(t("common.comingSoon"))}
      className="flex w-full items-center justify-between border-b py-3 text-left"
    >
      <span>
        <span className="block text-[13px] font-semibold">{label}</span>
        {placeholder && (
          <span className="text-muted-foreground mt-1 block text-[15px]">
            {placeholder}
          </span>
        )}
      </span>
      <ChevronRight className="text-muted-foreground size-5 shrink-0" />
    </button>
  );
}

export default LinkRow;
