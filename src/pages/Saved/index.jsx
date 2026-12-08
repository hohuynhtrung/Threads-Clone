import { useTranslation } from "react-i18next";
import PostCollection from "@/components/common/PostCollection";

const isSaved = (post) => !!post.is_saved_by_auth;

function Saved() {
  const { t } = useTranslation();

  return (
    <PostCollection
      title={t("sidebar.saved")}
      isMatch={isSaved}
      emptyTitle={t("collection.savedEmptyTitle")}
      emptyDesc={t("collection.savedEmptyDesc")}
    />
  );
}

export default Saved;
