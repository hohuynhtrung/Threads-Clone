import { useTranslation } from "react-i18next";
import ColumnMenu from "@/components/common/ColumnMenu";
import PageContainer from "@/components/common/PageContainer";
import { useColumnContext } from "@/providers/ColumnProvider/ColumnContext";
import InsightsList from "./InsightsList";
import OverviewPanel from "./OverviewPanel";

function Insights() {
  const { t } = useTranslation();
  const inColumn = !!useColumnContext();

  if (inColumn) {
    return (
      <PageContainer
        title={t("nav.insights")}
        actions={<ColumnMenu columnKey="insights" />}
      >
        <InsightsList />
      </PageContainer>
    );
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(360px,420px)_1fr]">
      <div className="lg:border-r">
        <h1 className="flex h-14 items-center px-6 text-[22px] font-semibold">
          {t("nav.insights")}
        </h1>
        <InsightsList />
      </div>
      <OverviewPanel />
    </div>
  );
}

export default Insights;
