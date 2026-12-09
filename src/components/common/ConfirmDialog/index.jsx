import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  danger = true,
  loading = false,
  onConfirm,
}) {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => !loading && onOpenChange(value)}
    >
      <DialogContent
        showCloseButton={false}
        onClick={(e) => e.stopPropagation()}
        className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-75 [&>button]:hidden"
      >
        <div className="px-6 pt-6 pb-5 text-center">
          <DialogTitle className="text-[15px] font-semibold">
            {title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground mt-2 text-[13px]">
            {description}
          </DialogDescription>
        </div>

        <div className="grid grid-cols-2 border-t">
          <button
            type="button"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className="hover:bg-accent/50 border-r py-3.5 text-[15px] disabled:opacity-50"
          >
            {cancelLabel ?? t("common.cancel")}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={cn(
              "hover:bg-accent/50 flex items-center justify-center gap-2 py-3.5 text-[15px] font-semibold disabled:opacity-50",
              danger && "text-red-500",
            )}
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {confirmLabel ?? t("common.confirm")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ConfirmDialog;
