import { useTranslation } from "react-i18next";
import PostCollection from "@/components/common/PostCollection";
import { selectIsFollowed } from "@/store/slices/interactionSlice";

const isFollowing = (post, state) => selectIsFollowed(state, post.user);

function Following() {
  const { t } = useTranslation();

  return (
    <PostCollection
      title={t("sidebar.following")}
      isMatch={isFollowing}
      emptyTitle={t("collection.followingEmptyTitle")}
      emptyDesc={t("collection.followingEmptyDesc")}
    />
  );
}

export default Following;
