import { useTranslation } from "react-i18next";
import PageContainer from "@/components/common/PageContainer";

function Search() {
  const { t } = useTranslation();

  return (
    <PageContainer title={t("nav.search")}>
      <div className="p-6">Search page</div>
    </PageContainer>
  );
}

export default Search;
