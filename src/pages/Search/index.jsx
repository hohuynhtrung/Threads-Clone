import { useTranslation } from "react-i18next";
import ColumnMenu from "@/components/common/ColumnMenu";
import PageContainer from "@/components/common/PageContainer";

function Search() {
  const { t } = useTranslation();

  return (
    <PageContainer
      title={t("Search")}
      actions={<ColumnMenu columnKey="search" />}
    >
      <div className="p-6">Search page</div>
    </PageContainer>
  );
}

export default Search;
