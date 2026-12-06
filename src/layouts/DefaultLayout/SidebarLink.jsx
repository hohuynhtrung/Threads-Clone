import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function SidebarLink({ item, iconOnly = false }) {
  const { t } = useTranslation();
  const Icon = item.icon;
  const IconRight = item.iconRight;
  const label = t(item.labelKey);

  const baseClass = cn(
    "text-foreground hover:bg-accent/60 flex items-center rounded-xl transition-colors",
    iconOnly ? "size-12 justify-center" : "h-9 w-full gap-4 px-3 text-[15px]",
  );

  const renderContent = (isActive = false) => (
    <>
      {Icon && (
        <Icon
          className="size-6 shrink-0"
          strokeWidth={isActive ? 2.25 : 1.75}
          fill={isActive && item.fillWhenActive ? "currentColor" : "none"}
        />
      )}
      {!iconOnly && (
        <>
          <span className="flex-1 truncate text-left">{label}</span>
          {IconRight && (
            <IconRight className="size-6 shrink-0" strokeWidth={1.75} />
          )}
        </>
      )}
    </>
  );

  if (!item.to) {
    return (
      <button
        type="button"
        aria-label={label}
        title={iconOnly ? label : undefined}
        onClick={item.onClick ?? (() => toast.info(t("common.comingSoon")))}
        className={baseClass}
      >
        {renderContent()}
      </button>
    );
  }

  return (
    <NavLink
      to={item.to}
      end={item.end}
      aria-label={label}
      title={iconOnly ? label : undefined}
      className={({ isActive }) =>
        cn(
          baseClass,
          isActive && (iconOnly ? "bg-accent" : "bg-accent font-medium"),
        )
      }
    >
      {({ isActive }) => renderContent(isActive)}
    </NavLink>
  );
}

export default SidebarLink;
