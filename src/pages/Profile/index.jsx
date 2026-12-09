import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import PageContainer from "@/components/common/PageContainer";
import PostSkeleton from "@/components/common/Post/PostSkeleton";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import NotFound from "@/pages/NotFound";
import Composer from "@/pages/Home/Composer";
import { refreshCurrentUser } from "@/store/slices/authSlice";
import ProfileActions from "./ProfileActions";
import ProfileHeader from "./ProfileHeader";
import ProfilePosts from "./ProfilePosts";
import ProfileTabs from "./ProfileTabs";
import usePublicProfile from "./usePublicProfile";
import useProfilePosts from "./useProfilePosts";
import FollowModal from "./FollowModal";
import useFollowCounts from "./useFollowCounts";
import ProfileReposts from "./ProfileReposts";
import EditProfileModal from "./EditProfileModal";

function ProfileBody({ user, isMe }) {
  const { t } = useTranslation();
  const [tab, setTab] = useState("threads");
  const [followModal, setFollowModal] = useState({
    open: false,
    tab: "followers",
  });
  const posts = useProfilePosts(user.id);
  const followState = useSelector(
    (state) => state.interactions.users[user.id]?.isFollowed,
  );
  const counts = useFollowCounts(user.id, followState);

  const followersCount = counts.followers ?? user.followers_count;

  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <ProfileHeader
        user={user}
        isMe={isMe}
        followersCount={followersCount}
        onOpenFollowers={() => setFollowModal({ open: true, tab: "followers" })}
        onEdit={() => setEditOpen(true)}
      />
      {isMe && (
        <EditProfileModal
          open={editOpen}
          onOpenChange={setEditOpen}
          user={user}
        />
      )}

      <FollowModal
        open={followModal.open}
        onOpenChange={(open) => setFollowModal((prev) => ({ ...prev, open }))}
        userId={user.id}
        initialTab={followModal.tab}
        counts={counts}
      />
      <ProfileTabs value={tab} onChange={setTab} />
      {tab === "threads" && (
        <>
          {isMe && <Composer />}
          <ProfilePosts posts={posts} />
        </>
      )}

      {tab === "reposts" && <ProfileReposts userId={user.id} />}

      {tab !== "threads" && tab !== "reposts" && (
        <p className="text-muted-foreground px-6 py-16 text-center text-sm">
          {t("common.comingSoon")}
        </p>
      )}
    </>
  );
}

export function ProfileContent({ name }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.auth.user);

  const isMe = currentUser?.username?.toLowerCase() === name.toLowerCase();
  const { user: otherUser, status, reload } = usePublicProfile(name, !isMe);
  const user = isMe ? currentUser : otherUser;

  useEffect(() => {
    if (isMe) dispatch(refreshCurrentUser());
  }, [isMe, dispatch]);

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(ROUTES.HOME);
  };

  const renderBody = () => {
    if (!isMe && status === "loading") {
      return (
        <>
          <PostSkeleton />
          <PostSkeleton />
        </>
      );
    }

    if (!isMe && status === "notFound") {
      return (
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold">
            {t("profile.notFoundTitle")}
          </h2>
          <p className="text-muted-foreground text-sm">
            {t("profile.notFoundDesc")}
          </p>
          <Button asChild className="rounded-xl">
            <Link to={ROUTES.HOME}>{t("Back Home")}</Link>
          </Button>
        </div>
      );
    }

    if (!isMe && status === "failed") {
      return (
        <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
          <p className="text-muted-foreground text-sm">{t("profile.error")}</p>
          <Button variant="outline" onClick={reload} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      );
    }

    return <ProfileBody user={user} isMe={isMe} />;
  };

  return (
    <PageContainer
      title={user?.username ?? name}
      onBack={isMe ? undefined : handleBack}
      actions={<ProfileActions />}
    >
      {renderBody()}
    </PageContainer>
  );
}

function Profile() {
  const { username } = useParams();

  if (!username.startsWith("@")) return <NotFound />;

  return <ProfileContent key={username} name={username.slice(1)} />;
}

export default Profile;
