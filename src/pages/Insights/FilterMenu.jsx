import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function FilterMenu({ value, onChange, options, icon: Icon }) {
  const { t } = useTranslation();
  const current =
    options.find((option) => option.value === value) ?? options[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="hover:bg-accent/60 flex h-11 items-center gap-2 rounded-full border px-4 text-[15px] font-medium"
          />
        }
      >
        {Icon && <Icon className="size-5" strokeWidth={1.75} />}
        <span>{t(current.labelKey)}</span>
        {!Icon && <ChevronDown className="text-muted-foreground size-4" />}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-52">
        <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
          {options.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {t(option.labelKey)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default FilterMenu;
