import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import userService from "@/services/userService";
import SearchUserRow from "./SearchUserRow";

function SuggestionsList() {
  const { t } = useTranslation();
  const userId = useSelector((state) => state.auth.user?.id);
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | succeeded | failed
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    userService
      .getSuggestions({ per_page: 20 }, controller.signal)
      .then((res) => {
        setUsers(res.data ?? []);
        setStatus("succeeded");
      })
      .catch((error) => {
        if (error?.code === "ERR_CANCELED") return;
        setStatus("failed");
      });

    return () => controller.abort();
  }, [userId, retry]);

  const reload = useCallback(() => setRetry((n) => n + 1), []);

  return (
    <section className="pt-5">
      <h2 className="px-5 text-[17px] font-semibold">
        {t("rightbar.suggestionsTitle")}
      </h2>

      {status === "loading" && (
        <div className="space-y-5 px-5 py-5">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
              <Skeleton className="h-10 w-24 rounded-xl" />
            </div>
          ))}
        </div>
      )}

      {status === "failed" && (
        <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
          <p className="text-muted-foreground text-sm">
            {t("rightbar.suggestionsError")}
          </p>
          <Button variant="outline" onClick={reload} className="rounded-xl">
            {t("feed.retry")}
          </Button>
        </div>
      )}

      {status === "succeeded" &&
        users.map((user) => (
          <div key={user.id} className="border-b last:border-b-0">
            <SearchUserRow user={user} detailed />
          </div>
        ))}
    </section>
  );
}

export default SuggestionsList;
