import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function PrivacyRow({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="py-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between text-left"
          >
            <span className="text-[13px] font-semibold">
              {t("editProfile.privacy")}
            </span>
            <span className="text-muted-foreground flex items-center gap-1 text-[13px]">
              {value ? t("editProfile.private") : t("editProfile.public")}
              <ChevronRight className="size-5" />
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuRadioGroup
            value={value ? "private" : "public"}
            onValueChange={(v) => onChange(v === "private")}
          >
            <DropdownMenuRadioItem value="public">
              {t("editProfile.public")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="private">
              {t("editProfile.private")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-muted-foreground mt-1 pr-6 text-xs">
        {t("editProfile.privacyDesc")}
      </p>
    </div>
  );
}

export default PrivacyRow;
