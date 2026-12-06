import { useState } from "react";
import { ListFilter, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ROUTES } from "@/constants/routes";

function SearchBox() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const keyword = query.trim();
    if (keyword) navigate(`${ROUTES.SEARCH}?q=${encodeURIComponent(keyword)}`);
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="bg-muted/60 focus-within:ring-foreground/15 flex h-13.5 items-center gap-3 rounded-full px-4 focus-within:ring-2"
    >
      <Search className="text-muted-foreground size-5 shrink-0" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("rightbar.searchPlaceholder")}
        aria-label={t("rightbar.searchPlaceholder")}
        className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-[15px] outline-none"
      />
      <button
        type="button"
        aria-label={t("rightbar.filter")}
        onClick={() => toast.info(t("common.comingSoon"))}
        className="text-muted-foreground hover:text-foreground"
      >
        <ListFilter className="size-5" />
      </button>
    </form>
  );
}

export default SearchBox;
