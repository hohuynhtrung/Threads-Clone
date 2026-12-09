import { useEffect, useRef, useState } from "react";
import { ChevronRight, ListFilter, Loader2, Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import useSearch from "@/hooks/useSearch";
import Highlight from "./Highlight";
import SearchUserRow from "./SearchUserRow";

function SearchField({ value, onChange, onSubmit }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const { topics, users, status } = useSearch(value, { topics: 4, users: 3 });

  const query = value.trim();
  const showDropdown = open && query.length >= 2;
  const isEmpty =
    status === "succeeded" && topics.length === 0 && users.length === 0;

  // Bấm ra ngoài thì đóng hộp gợi ý
  useEffect(() => {
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const submit = (text) => {
    setOpen(false);
    onSubmit(text);
  };

  return (
    <div ref={wrapRef} className="relative min-w-0 flex-1">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
        className="bg-muted/60 focus-within:ring-foreground/15 flex h-12 items-center gap-3 rounded-full px-4 focus-within:ring-2"
      >
        <Search className="text-muted-foreground size-5 shrink-0" />
        <input
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          placeholder={t("rightbar.searchPlaceholder")}
          aria-label={t("rightbar.searchPlaceholder")}
          autoComplete="off"
          className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-[15px] outline-none"
        />
        {status === "loading" && (
          <Loader2 className="text-muted-foreground size-4 shrink-0 animate-spin" />
        )}
        <button
          type="button"
          aria-label={t("rightbar.filter")}
          onClick={() => toast.info(t("common.comingSoon"))}
          className="text-muted-foreground hover:text-foreground shrink-0"
        >
          <ListFilter className="size-5" />
        </button>
      </form>

      {showDropdown && (
        <div className="bg-popover absolute inset-x-0 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-3xl border shadow-lg">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => submit(topic.name)}
              className="hover:bg-accent/50 flex w-full items-center gap-4 border-b px-5 py-4 text-left text-[15px]"
            >
              <Search className="text-muted-foreground size-5 shrink-0" />
              <span className="min-w-0 flex-1 truncate font-medium">
                <Highlight text={topic.name} query={query} />
              </span>
              <ChevronRight className="text-muted-foreground size-5 shrink-0" />
            </button>
          ))}

          {users.map((user) => (
            <div key={user.id} className="border-b last:border-b-0">
              <SearchUserRow
                user={user}
                query={query}
                onNavigate={() => setOpen(false)}
              />
            </div>
          ))}

          {isEmpty && (
            <p className="text-muted-foreground px-5 py-8 text-center text-sm">
              {t("search.noResults", { query })}
            </p>
          )}

          {status === "failed" && (
            <p className="text-muted-foreground px-5 py-8 text-center text-sm">
              {t("search.error")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchField;
