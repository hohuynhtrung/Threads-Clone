import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Post from "@/components/common/Post";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { ROUTES } from "@/constants/routes";
import NotFound from "@/pages/NotFound";
import usePostDetail from "@/pages/PostDetail/usePostDetail";

function EmbedContent({ postId }) {
  const { t } = useTranslation();
  const { post, postStatus } = usePostDetail(postId);

  if (postStatus === "loading") return <PostSkeleton />;
  if (postStatus !== "succeeded") {
    return (
      <p className="text-muted-foreground p-6 text-center text-sm">
        {t("postDetail.error")}
      </p>
    );
  }

  const url = ROUTES.postDetail(post.user.username, post.id);

  return (
    <div className="bg-card overflow-hidden rounded-2xl border">
      <Post post={post} bordered={false} />
      <Link
        to={url}
        target="_blank"
        rel="noreferrer"
        className="text-muted-foreground hover:text-foreground block border-t px-5 py-3 text-center text-[13px] font-medium"
      >
        {t("postMenu.viewOnThreads")}
      </Link>
    </div>
  );
}

function Embed() {
  const { username, postId } = useParams();
  if (!username.startsWith("@") || !/^\d+$/.test(postId)) return <NotFound />;

  return (
    <main className="bg-background min-h-dvh p-2">
      <EmbedContent key={postId} postId={postId} />
    </main>
  );
}

export default Embed;
