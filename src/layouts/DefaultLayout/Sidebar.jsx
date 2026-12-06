import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import Logo from "@/components/common/Logo";
import { cn } from "@/lib/utils";
import FullSidebar from "./FullSidebar";
import MoreMenu from "./MoreMenu";
import NavItem from "./NavItem";
import SidebarLink from "./SidebarLink";
import useSidebarItems from "./useSidebarItems";

function Sidebar({ items, onCreate }) {
  const { t } = useTranslation();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const { mainItems, feedItems } = useSidebarItems();

  return (
    <>
      {/* Cột icon: ≥768px, và chỉ còn dưới 1024px khi đã đăng nhập */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-20 flex-col items-center justify-between py-5 md:flex",
          isAuthenticated && "lg:hidden",
        )}
      >
        <Logo />

        <nav className="flex flex-col items-center gap-1">
          {isAuthenticated ? (
            <>
              {mainItems.map((item) => (
                <SidebarLink key={item.key} item={item} iconOnly />
              ))}
              <button
                type="button"
                aria-label={t("nav.create")}
                title={t("nav.create")}
                onClick={onCreate}
                className="bg-foreground text-background mt-2 flex size-12 items-center justify-center rounded-xl transition-opacity hover:opacity-90"
              >
                <Plus className="size-6" strokeWidth={2.5} />
              </button>
            </>
          ) : (
            items.map((item) => <NavItem key={item.key} item={item} />)
          )}
        </nav>

        <MoreMenu side="right" />
      </aside>

      {isAuthenticated && (
        <FullSidebar
          mainItems={mainItems}
          feedItems={feedItems}
          onCreate={onCreate}
        />
      )}
    </>
  );
}

export default Sidebar;
