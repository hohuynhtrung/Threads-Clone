import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

function MediaPreview({ files, onRemove }) {
  const { t } = useTranslation();
  if (!files.length) return null;

  return (
    <div className="mt-3 flex gap-2 overflow-x-auto">
      {files.map((item) => (
        <div key={item.id} className="relative shrink-0">
          {item.isVideo ? (
            <video
              src={item.url}
              muted
              playsInline
              className="h-48 w-auto max-w-65 rounded-xl border object-cover"
            />
          ) : (
            <img
              src={item.url}
              alt=""
              className="h-48 w-auto max-w-65 rounded-xl border object-cover"
            />
          )}
          <button
            type="button"
            aria-label={t("createPost.removeMedia")}
            onClick={() => onRemove(item.id)}
            className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default MediaPreview;
