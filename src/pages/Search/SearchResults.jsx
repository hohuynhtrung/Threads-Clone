import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@/components/ui/skeleton";
import useSearch from "@/hooks/useSearch";
import SearchUserRow from "./SearchUserRow";

const LIMITS = { topics: 10, users: 20, delay: 0 };

function SearchResults({ query, onPickTopic }) {
  const { t } = useTranslation();
  const { topics, users, status } = useSearch(query, LIMITS);

  if (status === "loading" && topics.length === 0 && users.length === 0) {
    return (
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
    );
  }

  if (status === "failed") {
    return (
      <p className="text-muted-foreground px-6 py-16 text-center text-sm">
        {t("search.error")}
      </p>
    );
  }

  if (status === "succeeded" && topics.length === 0 && users.length === 0) {
    return (
      <p className="text-muted-foreground px-6 py-16 text-center text-sm">
        {t("search.noResults", { query })}
      </p>
    );
  }

  return (
    <div>
      {topics.length > 0 && (
        <section className="border-b px-5 py-4">
          <h2 className="text-[15px] font-semibold">{t("search.topics")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => onPickTopic(topic.name)}
                className="bg-muted hover:bg-accent flex items-center gap-2 rounded-full px-4 py-2 text-[15px]"
              >
                <Search className="text-muted-foreground size-4" />
                {topic.name}
              </button>
            ))}
          </div>
        </section>
      )}

      {users.length > 0 && (
        <section className="pt-4">
          <h2 className="px-5 text-[15px] font-semibold">
            {t("search.profiles")}
          </h2>
          <div className="mt-1">
            {users.map((user) => (
              <SearchUserRow key={user.id} user={user} query={query} detailed />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default SearchResults;
