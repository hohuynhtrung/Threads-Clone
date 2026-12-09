import { useTranslation } from "react-i18next";
import ColumnMenu from "@/components/common/ColumnMenu";
import PageContainer from "@/components/common/PageContainer";

function Activity() {
  const { t } = useTranslation();

  return (
    <PageContainer
      title={t("Activity")}
      actions={<ColumnMenu columnKey="activity" />}
    >
      <p className="text-muted-foreground px-6 py-16 text-center text-sm">
        {t("common.comingSoon")}
      </p>
    </PageContainer>
  );
}

export default Activity;
