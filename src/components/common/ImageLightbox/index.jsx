import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useTranslation } from "react-i18next";

function ImageLightbox({ src, alt, onClose }) {
  const { t } = useTranslation();

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="bg-background/60 fixed inset-0 z-50 flex items-center justify-center backdrop-blur-3xl"
    >
      <button
        type="button"
        autoFocus
        aria-label={t("mediaViewer.close")}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="bg-muted/60 hover:bg-muted absolute top-5 left-5 flex size-11 items-center justify-center rounded-full"
      >
        <X className="size-6" />
      </button>

      <img
        src={src}
        alt={alt}
        className="size-[min(360px,80vw)] rounded-full object-cover shadow-xl"
      />
    </div>,
    document.body,
  );
}

export default ImageLightbox;
