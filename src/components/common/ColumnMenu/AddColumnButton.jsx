import { SquarePlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ADDABLE_COLUMNS } from "@/constants/columns";
import useColumns from "@/hooks/useColumns";
import AddColumnMenuContent from "./AddColumnMenuContent";

function AddColumnButton() {
  const { t } = useTranslation();
  const { keys, saving, addColumn } = useColumns();

  const hasOptions = ADDABLE_COLUMNS.some((item) => !keys.includes(item.key));
  if (!hasOptions) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("columns.addTitle")}
          title={t("columns.addTitle")}
          className="hover:bg-accent/60 flex size-12 items-center justify-center rounded-full"
        >
          <SquarePlus className="size-7" strokeWidth={1.75} />
        </button>
      </DropdownMenuTrigger>
      <AddColumnMenuContent
        keys={keys}
        onAdd={addColumn}
        disabled={saving}
        align="start"
      />
    </DropdownMenu>
  );
}

export default AddColumnButton;
