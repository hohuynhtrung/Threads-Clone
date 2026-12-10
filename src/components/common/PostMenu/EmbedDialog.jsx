import { Copy } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import copyToClipboard from "@/utils/copyToClipboard";
import { getEmbedCode } from "@/utils/postLinks";

function EmbedDialog({ post, open, onOpenChange }) {
  const { t } = useTranslation();
  const code = getEmbedCode(post);

  const handleCopy = async () => {
    const ok = await copyToClipboard(code);
    if (ok) toast.success(t("postMenu.embedCopied"));
    else toast.error(t("common.error"));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onClick={(e) => e.stopPropagation()}
        className="gap-0 rounded-3xl p-0 sm:max-w-140 [&>button]:hidden"
      >
        <div className="px-6 pt-6">
          <DialogTitle className="text-[17px] font-semibold">
            {t("postMenu.embedTitle")}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground mt-1 text-[13px]">
            {t("postMenu.embedDesc")}
          </DialogDescription>
        </div>

        <textarea
          readOnly
          value={code}
          rows={5}
          onFocus={(e) => e.target.select()}
          className="bg-muted/50 mx-6 mt-4 resize-none rounded-xl border p-3 font-mono text-[13px] outline-none"
        />

        <div className="flex gap-2 px-6 py-5">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="hover:bg-accent/50 h-11 flex-1 rounded-xl border text-[15px] font-semibold"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="bg-foreground text-background flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-[15px] font-semibold hover:opacity-90"
          >
            <Copy className="size-4" />
            {t("postMenu.copyCode")}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default EmbedDialog;
