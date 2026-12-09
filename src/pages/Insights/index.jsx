import { useTranslation } from "react-i18next";
import ColumnMenu from "@/components/common/ColumnMenu";
import PageContainer from "@/components/common/PageContainer";

function Insights() {
  const { t } = useTranslation();

  return (
    <PageContainer
      title={t("nav.insights")}
      actions={<ColumnMenu columnKey="insights" />}
    >
      <p className="text-muted-foreground px-6 py-16 text-center text-sm">
        {t("common.comingSoon")}
      </p>
    </PageContainer>
  );
}

export default Insights;
