import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

function MenuRow({ label, icon: Icon, trailing, danger = false, onClick }) {
  return (
    <DropdownMenuItem
      onClick={onClick}
      className={cn(
        "h-11 justify-between gap-6 px-3 text-[15px] font-medium",
        danger && "text-red-500 focus:text-red-500",
      )}
    >
      <span>{label}</span>
      {trailing && (
        <span className="text-muted-foreground font-normal">{trailing}</span>
      )}
      {Icon && <Icon className="size-5 shrink-0" strokeWidth={1.75} />}
    </DropdownMenuItem>
  );
}

export default MenuRow;
