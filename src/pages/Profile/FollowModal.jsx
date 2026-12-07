import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import userService from "@/services/userService";
import formatCount from "@/utils/formatCount";
import FollowList from "./FollowList";
import useUserList from "./useUserList";

const TABS = [
  {
    key: "followers",
    fetcher: userService.getFollowers,
    labelKey: "profile.tabsFollow.followers",
  },
  {
    key: "following",
    fetcher: userService.getFollowings,
    labelKey: "profile.tabsFollow.following",
  },
];

function FollowModalBody({ userId, initialTab, counts, onClose }) {
  const { t } = useTranslation();
  const [tab, setTab] = useState(initialTab);
  const scrollRef = useRef(null);

  const [opened, setOpened] = useState({ [initialTab]: true });
  const followers = useUserList(
    userService.getFollowers,
    userId,
    !!opened.followers,
  );
  const following = useUserList(
    userService.getFollowings,
    userId,
    !!opened.following,
  );
  const lists = { followers, following };

  const handleTab = (key) => {
    setTab(key);
    setOpened((prev) => ({ ...prev, [key]: true }));
    scrollRef.current?.scrollTo({ top: 0 });
  };

  // Số trên tab: ưu tiên số vừa tải được, chưa có thì dùng số đã biết ở trang hồ sơ
  const countOf = (key) => lists[key].total ?? counts[key];

  return (
    <>
      <DialogTitle className="sr-only">
        {t("profile.followModalTitle")}
      </DialogTitle>
      <DialogDescription className="sr-only">
        {t("profile.followModalDesc")}
      </DialogDescription>

      <div role="tablist" className="flex shrink-0 border-b">
        {TABS.map(({ key, labelKey }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => handleTab(key)}
            className={cn(
              "-mb-px flex flex-1 flex-col items-center gap-0.5 border-b py-4 transition-colors",
              tab === key
                ? "border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground border-transparent",
            )}
          >
            <span className="text-[17px] font-semibold">{t(labelKey)}</span>
            <span className="text-sm">
              {countOf(key) == null ? "–" : formatCount(countOf(key))}
            </span>
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
      >
        <FollowList
          key={tab}
          list={lists[tab]}
          variant={tab}
          scrollRef={scrollRef}
          onNavigate={onClose}
        />
      </div>
    </>
  );
}

function FollowModal({
  open,
  onOpenChange,
  userId,
  initialTab = "followers",
  counts,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[min(720px,85vh)] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-150 [&>button]:hidden">
        <FollowModalBody
          userId={userId}
          initialTab={initialTab}
          counts={counts}
          onClose={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export default FollowModal;
