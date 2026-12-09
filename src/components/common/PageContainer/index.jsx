import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { useColumnContext } from "@/providers/ColumnProvider/ColumnContext";

const RADIUS = "1.5rem";

const cornerMask = {
  backgroundImage: [
    `radial-gradient(circle at 100% 100%, transparent calc(${RADIUS} - 0.5px), var(--background) ${RADIUS})`,
    `radial-gradient(circle at 0 100%, transparent calc(${RADIUS} - 0.5px), var(--background) ${RADIUS})`,
  ].join(","),
  backgroundSize: `${RADIUS} ${RADIUS}, ${RADIUS} ${RADIUS}`,
  backgroundPosition: "left top, right top",
  backgroundRepeat: "no-repeat",
};

function PageContainer({
  title,
  headerContent,
  actions,
  onBack,
  className,
  children,
}) {
  const { t } = useTranslation();
  const column = useColumnContext();

  const backButton = onBack && (
    <button
      type="button"
      onClick={onBack}
      aria-label={t("common.back")}
      className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
    >
      <ArrowLeft className="size-6" />
    </button>
  );

  const heading = (
    <div
      className={cn(
        "flex items-center gap-3",
        headerContent && "min-w-0 flex-1",
      )}
    >
      {backButton}
      {headerContent ?? <h1 className="text-[17px] font-semibold">{title}</h1>}
    </div>
  );

  // Trong cột: tiêu đề cố định, card có thanh cuộn riêng
  if (column) {
    return (
      <div className="flex h-full flex-col">
        <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 px-6">
          {heading}
          {actions && <div className="flex items-center gap-1">{actions}</div>}
        </header>

        <div
          ref={column.scrollRef}
          data-column-scroll
          className={cn(
            "bg-card min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-t-3xl border border-b-0",
            className,
          )}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div>
      <header
        className={cn(
          "bg-background sticky top-14 z-30 flex h-14 items-center gap-2 px-2 md:top-0 md:justify-between md:px-6",
          onBack || headerContent ? "justify-between" : "justify-center",
        )}
      >
        {heading}
        {actions && (
          <div className="hidden items-center gap-1 md:flex">{actions}</div>
        )}
      </header>

      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-14 z-20 hidden h-0 md:block"
      >
        <div style={cornerMask} className="absolute inset-x-0 top-0 h-6" />
        <div className="absolute inset-x-0 top-0 h-6 rounded-t-3xl border border-b-0" />
      </div>

      <div
        className={cn(
          "bg-card min-h-[calc(100dvh-7rem)] border-t md:min-h-[calc(100dvh-3.5rem)] md:rounded-t-3xl md:border md:border-b-0",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default PageContainer;
