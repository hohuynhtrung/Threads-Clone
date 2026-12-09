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
} from "@/store/slices/interactionSlice";

function PostMenu({ post }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const isMe = useSelector((state) => state.auth.user?.id === post.user_id);
  const requireAuth = useRequireAuth();
  const isMuted = useSelector((state) => selectIsMuted(state, post.user));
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

  const handleOpenChange = (next) => {
    if (next) refresh();
    setOpen(next);
  };

  const saveRow = (
    <MenuRow
      label={isSaved ? t("post.unsave") : t("post.save")}
      icon={Bookmark}
      onClick={save}
    />
  );

  return (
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
                onClick={comingSoon}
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
                onClick={comingSoon}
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
                label={t("postMenu.restrict")}
                icon={UserCog}
                onClick={comingSoon}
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
  );
}

export default PostMenu;
