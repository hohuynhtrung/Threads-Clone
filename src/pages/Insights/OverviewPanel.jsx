import { useState, useMemo } from "react";
import { ChevronDown, CircleEllipsis, Info } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import InsightsChart from "./InsightsChart";
import ViewerTypes from "./ViewerTypes";

const STATS = [
  { key: "views", value: "0", change: "0%" },
  { key: "viewers", value: "0", change: "0%" },
  { key: "netFollowers", value: "+0", change: "0%" },
  { key: "interactions", value: "0", change: "0%" },
];

function InfoButton() {
  const { t } = useTranslation();

  return (
    <button
      type="button"
      aria-label={t("insights.info")}
      onClick={() => toast.info(t("common.comingSoon"))}
      className="text-muted-foreground hover:text-foreground"
    >
      <Info className="size-6" strokeWidth={1.5} />
    </button>
  );
}

function OverviewPanel() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState("views");
  const comingSoon = () => toast.info(t("common.comingSoon"));
  const sinceDate = useMemo(() => {
    const start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    return new Intl.DateTimeFormat(i18n.resolvedLanguage, {
      month: "short",
      day: "numeric",
    }).format(start);
  }, [i18n.resolvedLanguage]);

  return (
    <section className="px-6 pb-10 lg:px-10">
      <header className="flex h-18 items-center justify-between gap-3">
        <button
          type="button"
          onClick={comingSoon}
          className="flex items-baseline gap-3 text-left"
        >
          <h2 className="text-[22px] font-semibold">
            {t("insights.overview")}
          </h2>
          <span className="text-muted-foreground flex items-center gap-1 text-[22px]">
            {t("insights.last30")}
            <ChevronDown className="size-5" />
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={comingSoon}
            className="hover:bg-accent/60 h-10 rounded-xl border px-4 text-[15px] font-medium"
          >
            {t("insights.exportPdf")}
          </button>
          <button
            type="button"
            aria-label={t("nav.more")}
            onClick={comingSoon}
            className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
          >
            <CircleEllipsis className="size-6" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      <div className="bg-card overflow-hidden rounded-3xl border">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h3 className="text-[22px] font-semibold">
              {t("insights.summary")}
            </h3>
            <InfoButton />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat) => (
              <button
                key={stat.key}
                type="button"
                onClick={() => setSelected(stat.key)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-colors",
                  selected === stat.key ? "bg-muted/70" : "hover:bg-accent/40",
                )}
              >
                <span className="text-muted-foreground block text-[15px]">
                  {t(`insights.stats.${stat.key}`)}
                </span>
                <span className="mt-2 block text-[26px] leading-none font-bold">
                  {stat.value}
                </span>
                <span className="text-muted-foreground mt-3 block text-[15px]">
                  {stat.change}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <InsightsChart />
          </div>
        </div>

        <div className="border-t p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <h3 className="text-[22px] font-semibold">
              {t("insights.viewers")}
            </h3>
            <InfoButton />
          </div>
          <p className="mt-6 text-5xl font-bold">0</p>
          <p className="text-muted-foreground mt-1 text-[17px] font-medium">
            {t("insights.since", { percent: "0%", date: sinceDate })}
          </p>

          <ViewerTypes />
        </div>
      </div>
    </section>
  );
}

export default OverviewPanel;
