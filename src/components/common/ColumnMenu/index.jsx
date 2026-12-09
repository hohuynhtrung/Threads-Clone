import { CircleEllipsis, Columns2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useColumns from "@/hooks/useColumns";
import { useColumnContext } from "@/providers/ColumnProvider/ColumnContext";
import AddColumnMenuContent from "./AddColumnMenuContent";

function ColumnMenu({ columnKey }) {
  const { t } = useTranslation();
  const inBoard = !!useColumnContext();
  const { keys, saving, addColumn, removeColumn } = useColumns();
  const isColumn = keys.includes(columnKey);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("nav.more")}
          title={t("nav.more")}
          className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
        >
          <CircleEllipsis className="size-6" strokeWidth={1.75} />
        </button>
      </DropdownMenuTrigger>

      {columnKey === "home" ? (
        <AddColumnMenuContent keys={keys} onAdd={addColumn} disabled={saving} />
      ) : (
        <DropdownMenuContent align="end" className="w-56">
          {inBoard || isColumn ? (
            <DropdownMenuItem
              disabled={saving}
              onClick={() => removeColumn(columnKey)}
              className="justify-between text-red-500 focus:text-red-500"
            >
              {t("columns.remove")}
            </DropdownMenuItem>
          ) : (
            <DropdownMenuItem
              disabled={saving}
              onClick={() => addColumn(columnKey)}
              className="justify-between"
            >
              {t("columns.add")}
              <Columns2 className="size-4" />
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
}

export default ColumnMenu;
