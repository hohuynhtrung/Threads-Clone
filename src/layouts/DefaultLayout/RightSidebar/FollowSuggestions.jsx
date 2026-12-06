import { useEffect, useState } from "react";
import { BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/constants/routes";
import userService from "@/services/userService";
import formatCount from "@/utils/formatCount";

const LIMIT = 5;

function SuggestionSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-11 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
      <Skeleton className="h-9 w-20 rounded-xl" />
    </div>
  );
}

function FollowSuggestions() {
  const { t } = useTranslation();
  const userId = useSelector((state) => state.auth.user?.id);
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    userService
      .getSuggestions({ per_page: LIMIT }, controller.signal)
      .then((res) => {
        setUsers((res.data ?? []).slice(0, LIMIT));
        setStatus("succeeded");
      })
      .catch((error) => {
        if (error.code === "ERR_CANCELED") return;
        setStatus("failed");
      });

    return () => controller.abort();
  }, [userId]);

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">
        {t("rightbar.suggestionsTitle")}
      </h2>

      <div className="mt-5 space-y-5">
        {status === "loading" &&
          Array.from({ length: 3 }, (_, i) => <SuggestionSkeleton key={i} />)}

        {status === "failed" && (
          <p className="text-muted-foreground text-sm">
            {t("rightbar.suggestionsError")}
          </p>
        )}

        {status === "succeeded" &&
          users.map((user) => (
            <div key={user.id} className="flex items-start gap-3">
              <Link to={ROUTES.profile(user.username)} className="shrink-0">
                <UserAvatar user={user} className="size-11" />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  to={ROUTES.profile(user.username)}
                  className="flex items-center gap-1 text-[15px] font-semibold hover:underline"
                >
                  <span className="truncate">{user.username}</span>
                  {user.verified && (
                    <BadgeCheck className="text-background size-4 shrink-0 fill-blue-500" />
                  )}
                </Link>
                <p className="text-muted-foreground truncate text-[15px]">
                  {user.name}
                </p>
                <p className="mt-1 line-clamp-2 text-sm">
                  {user.bio ||
                    t("rightbar.followers", {
                      value: formatCount(user.followers_count),
                    })}
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => toast.info(t("common.comingSoon"))}
                className="rounded-xl px-4 font-semibold"
              >
                {t("rightbar.follow")}
              </Button>
            </div>
          ))}
      </div>
    </section>
  );
}

export default FollowSuggestions;
