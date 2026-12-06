import { Equal, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import Logo from "@/components/common/Logo";
import MoreMenu from "./MoreMenu";
import SidebarLink from "./SidebarLink";

function FullSidebar({ mainItems, feedItems, onCreate }) {
  const { t } = useTranslation();

  return (
    <aside className="bg-background fixed inset-y-0 left-0 z-30 hidden w-70 flex-col px-3 py-5 lg:flex">
      <div className="flex items-center justify-between px-2">
        <Logo withText />
        <MoreMenu side="right" icon={Equal} className="size-10" />
      </div>

      <div className="mt-5 flex-1 overflow-y-auto">
        <nav className="flex flex-col">
          {mainItems.map((item) => (
            <SidebarLink key={item.key} item={item} />
          ))}
        </nav>

        <div className="text-muted-foreground mt-8 mb-1 flex items-center justify-between px-3 text-sm">
          <span>{t("sidebar.otherFeeds")}</span>
          <button
            type="button"
            onClick={() => toast.info(t("common.comingSoon"))}
            className="hover:text-foreground"
          >
            {t("sidebar.edit")}
          </button>
        </div>

        <nav className="flex flex-col">
          {feedItems.map((item) => (
            <SidebarLink key={item.key} item={item} />
          ))}
        </nav>
      </div>

      <button
        type="button"
        onClick={onCreate}
        className="bg-foreground text-background mt-4 flex h-10 w-[75%] items-center justify-center gap-2 rounded-full text-base font-semibold transition-opacity hover:opacity-90"
      >
        <Plus className="size-6" strokeWidth={2.5} />
        {t("sidebar.newThread")}
      </button>
    </aside>
  );
}

export default FullSidebar;
