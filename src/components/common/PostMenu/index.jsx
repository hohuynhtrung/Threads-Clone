import { useState } from "react";
import {
  Ban,
  Bookmark,
  Braces,
  ChartNoAxesColumn,
  ChevronRight,
  Ellipsis,
  EyeOff,
  Flag,
  HeartOff,
  History,
  Link2,
  Pin,
  Sparkles,
  Trash2,
  UserCog,
  UserX,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/routes";
import useEditCountdown from "@/hooks/useEditCountdown";
import usePostInteractions from "@/hooks/usePostInteractions";
import { openEditPost } from "@/store/slices/uiSlice";
import MenuRow from "./MenuRow";
import useRequireAuth from "@/hooks/useRequireAuth";
import {
  muteUser,
  selectIsMuted,
  unmuteUser,
  selectIsRestricted,
  toggleRestrict,
  deletePost,
} from "@/store/slices/interactionSlice";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import copyToClipboard from "@/utils/copyToClipboard";
import { getEmbedCode, getPostUrl } from "@/utils/postLinks";
import EmbedDialog from "./EmbedDialog";

function PostMenu({ post }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const isMe = useSelector((state) => state.auth.user?.id === post.user_id);
  const requireAuth = useRequireAuth();
  const isMuted = useSelector((state) => selectIsMuted(state, post.user));
  const isRestricted = useSelector((state) =>
    selectIsRestricted(state, post.user),
  );
  const { isSaved, save } = usePostInteractions(post);
  const {
    canEdit,
    label: editLabel,
    refresh,
  } = useEditCountdown(post.created_at, open);

  const comingSoon = () => toast.info(t("common.comingSoon"));

  const copyLink = async () => {
    const url = `${window.location.origin}${ROUTES.postDetail(post.user.username, post.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("postMenu.linkCopied"));
    } catch {
      toast.error(t("common.error"));
    }
  };

  const getEmbed = async () => {
    const ok = await copyToClipboard(getEmbedCode(post));
    if (ok) toast.success(t("postMenu.embedCopied"));
    setEmbedOpen(true);
  };

  const handleOpenChange = (next) => {
    if (next) refresh();
    setOpen(next);
  };

  const handleDelete = () => {
    if (!window.confirm(t("postMenu.deleteConfirm"))) return;

    dispatch(deletePost(post))
      .then(() => toast.success(t("postMenu.deleted")))
      .catch((error) =>
        toast.error(error?.response?.data?.message || t("common.error")),
      );
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await dispatch(deletePost(post));
      setConfirmOpen(false);
      toast.success(t("postMenu.deleted"));
    } catch (error) {
      setDeleting(false);
      toast.error(error?.response?.data?.message || t("common.error"));
    }
  };

  const saveRow = (
    <MenuRow
      label={isSaved ? t("post.unsave") : t("post.save")}
      icon={Bookmark}
      onClick={save}
    />
  );

  return (
    <>
      <DropdownMenu open={open} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              aria-label={t("post.more")}
              className="text-muted-foreground hover:bg-accent/60 ml-auto flex size-8 items-center justify-center rounded-full"
            />
          }
        >
          <Ellipsis className="size-5" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-72 rounded-2xl p-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          <DropdownMenuGroup>
            <MenuRow
              label={t("postMenu.askAI")}
              icon={Sparkles}
              onClick={comingSoon}
            />
          </DropdownMenuGroup>

          {isMe ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={t("postMenu.insights")}
                  icon={ChartNoAxesColumn}
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>

              {canEdit && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <MenuRow
                      label={t("postMenu.edit")}
                      trailing={editLabel}
                      onClick={() => dispatch(openEditPost(post))}
                    />
                  </DropdownMenuGroup>
                </>
              )}

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={t("postMenu.copyLink")}
                  icon={Link2}
                  onClick={copyLink}
                />
                <MenuRow
                  label={t("postMenu.embed")}
                  icon={Braces}
                  onClick={getEmbed}
                />
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {saveRow}
                <MenuRow
                  label={t("postMenu.pin")}
                  icon={Pin}
                  onClick={comingSoon}
                />
                <MenuRow
                  label={t("postMenu.archive")}
                  icon={History}
                  onClick={comingSoon}
                />
                <MenuRow
                  label={t("postMenu.hideCounts")}
                  icon={HeartOff}
                  onClick={comingSoon}
                />
                <MenuRow
                  label={t("postMenu.postOptions")}
                  icon={ChevronRight}
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={t("postMenu.delete")}
                  icon={Trash2}
                  danger
                  onClick={() => setConfirmOpen(true)}
                />
              </DropdownMenuGroup>
            </>
          ) : (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={t("postMenu.copyLink")}
                  icon={Link2}
                  onClick={copyLink}
                />
                <MenuRow
                  label={t("postMenu.embed")}
                  icon={Braces}
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {saveRow}
                <MenuRow
                  label={t("postMenu.notInterested")}
                  icon={EyeOff}
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={t("postMenu.addToFeed")}
                  icon={ChevronRight}
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <MenuRow
                  label={isMuted ? t("postMenu.unmute") : t("postMenu.mute")}
                  icon={UserX}
                  onClick={() =>
                    requireAuth(() =>
                      dispatch(isMuted ? unmuteUser(post) : muteUser(post)),
                    )
                  }
                />
                <MenuRow
                  label={
                    isRestricted
                      ? t("postMenu.unrestrict")
                      : t("postMenu.restrict")
                  }
                  icon={UserCog}
                  onClick={() =>
                    requireAuth(() => dispatch(toggleRestrict(post.user)))
                  }
                />
                <MenuRow
                  label={t("postMenu.block")}
                  icon={Ban}
                  danger
                  onClick={comingSoon}
                />
                <MenuRow
                  label={t("postMenu.report")}
                  icon={Flag}
                  danger
                  onClick={comingSoon}
                />
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("postMenu.deleteTitle")}
        description={t("postMenu.deleteDesc")}
        confirmLabel={t("postMenu.delete")}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />

      <EmbedDialog post={post} open={embedOpen} onOpenChange={setEmbedOpen} />
    </>
  );
}

export default PostMenu;
