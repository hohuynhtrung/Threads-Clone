import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const baseClass =
  "flex size-12 items-center justify-center rounded-xl transition-colors hover:bg-accent";

function NavItem({ item, className }) {
  const { t } = useTranslation();
  const Icon = item.icon;
  const label = t(item.labelKey);

  if (!item.to) {
    return (
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={item.onClick}
        className={cn(baseClass, "bg-accent text-foreground", className)}
      >
        <Icon className="size-6" strokeWidth={2.5} />
      </button>
    );
  }

  return (
    <NavLink
      to={item.to}
      end={item.end}
      aria-label={label}
      title={label}
      className={({ isActive }) =>
        cn(
          baseClass,
          isActive ? "text-foreground" : "text-muted-foreground",
          className,
        )
      }
    >
      {({ isActive }) => (
        <Icon className="size-6" strokeWidth={isActive ? 2.5 : 1.75} />
      )}
    </NavLink>
  );
}

export default NavItem;
