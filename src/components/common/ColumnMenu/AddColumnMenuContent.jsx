import { useTranslation } from "react-i18next";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { ADDABLE_COLUMNS } from "@/constants/columns";

function AddColumnMenuContent({ keys, onAdd, disabled, align = "end" }) {
  const { t } = useTranslation();
  const options = ADDABLE_COLUMNS.filter((item) => !keys.includes(item.key));

  return (
    <DropdownMenuContent align={align} className="w-56">
      <DropdownMenuGroup>
        <DropdownMenuLabel className="text-muted-foreground text-xs font-normal">
          {t("columns.addTitle")}
        </DropdownMenuLabel>

        {options.map((item) => (
          <DropdownMenuItem
            key={item.key}
            disabled={disabled}
            onClick={() => onAdd(item.key)}
          >
            {t(item.labelKey)}
          </DropdownMenuItem>
        ))}

        {options.length === 0 && (
          <p className="text-muted-foreground px-2 py-3 text-sm">
            {t("columns.none")}
          </p>
        )}
      </DropdownMenuGroup>
    </DropdownMenuContent>
  );
}

export default AddColumnMenuContent;
