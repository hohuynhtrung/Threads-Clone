import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const TABS = ["threads", "replies", "media", "reposts"];

function ProfileTabs({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div role="tablist" className="mt-4 flex border-b">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={value === tab}
          onClick={() => onChange(tab)}
          className={cn(
            "-mb-px flex-1 border-b-2 py-3 text-[15px] font-semibold transition-colors",
            value === tab
              ? "border-foreground text-foreground"
              : "text-muted-foreground hover:text-foreground border-transparent",
          )}
        >
          {t(`profile.tabs.${tab}`)}
        </button>
      ))}
    </div>
  );
}

export default ProfileTabs;
