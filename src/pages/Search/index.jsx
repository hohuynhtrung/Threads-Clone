import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ColumnMenu from "@/components/common/ColumnMenu";
import PageContainer from "@/components/common/PageContainer";
import { useColumnContext } from "@/providers/ColumnProvider/ColumnContext";
import SearchField from "./SearchField";
import SearchResults from "./SearchResults";
import SuggestionsList from "./SuggestionsList";

function Search() {
  const { t } = useTranslation();
  const inColumn = !!useColumnContext();
  const [searchParams, setSearchParams] = useSearchParams();

  // Trong bảng cột thì không đọc ?q= vì URL đó thuộc trang chủ
  const urlQuery = inColumn ? "" : (searchParams.get("q") ?? "");
  const [text, setText] = useState(urlQuery);
  const [committed, setCommitted] = useState(urlQuery); // từ khóa đã nhấn Enter

  // Đổi ?q= từ bên ngoài (ví dụ ô tìm kiếm ở cột phải) thì đồng bộ lại
  useEffect(() => {
    setText(urlQuery);
    setCommitted(urlQuery);
  }, [urlQuery]);

  const commit = (value) => {
    const q = value.trim();
    setText(q);
    setCommitted(q);
    if (!inColumn) setSearchParams(q ? { q } : {}, { replace: true });
  };

  const handleChange = (value) => {
    setText(value);
    // Xóa hết chữ thì quay về danh sách gợi ý theo dõi
    if (!value.trim() && committed) commit("");
  };

  return (
    <PageContainer
      title={t("nav.search")}
      headerContent={
        <SearchField value={text} onChange={handleChange} onSubmit={commit} />
      }
      actions={<ColumnMenu columnKey="search" />}
    >
      {committed.length >= 2 ? (
        <SearchResults query={committed} onPickTopic={commit} />
      ) : (
        <SuggestionsList />
      )}
    </PageContainer>
  );
}

export default Search;
