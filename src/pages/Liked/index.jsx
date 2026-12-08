import { useTranslation } from "react-i18next";
import PostCollection from "@/components/common/PostCollection";
import { selectPostView } from "@/store/slices/interactionSlice";

const isLiked = (post, state) => selectPostView(state, post).isLiked;

function Liked() {
  const { t } = useTranslation();

  return (
    <PostCollection
      title={t("sidebar.liked")}
      isMatch={isLiked}
      emptyTitle={t("collection.likedEmptyTitle")}
      emptyDesc={t("collection.likedEmptyDesc")}
    />
  );
}

export default Liked;
