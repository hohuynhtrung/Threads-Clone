import { useState } from "react";
import { Search, Send, SquarePen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const TABS = ["inbox", "requests"];

function Messages() {
  const { t } = useTranslation();
  const [tab, setTab] = useState("inbox");
  const [query, setQuery] = useState("");
  const comingSoon = () => toast.info(t("common.comingSoon"));

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(360px,420px)_1fr]">
      {/* Khung trái: danh sách hội thoại */}
      <div className="flex flex-col lg:border-r">
        <header className="flex h-14 items-center justify-between px-6">
          <h1 className="text-[22px] font-semibold">{t("nav.messages")}</h1>
          <button
            type="button"
            aria-label={t("messages.newMessage")}
            title={t("messages.newMessage")}
            onClick={comingSoon}
            className="hover:bg-accent/60 flex size-10 items-center justify-center rounded-full"
          >
            <SquarePen className="size-6" strokeWidth={1.75} />
          </button>
        </header>

        <div className="px-6 pt-1 pb-4">
          <label className="bg-muted/60 focus-within:ring-foreground/15 flex h-13 items-center gap-3 rounded-full px-4 focus-within:ring-2">
            <Search className="text-muted-foreground size-5 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("nav.search")}
              aria-label={t("nav.search")}
              className="placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-[15px] outline-none"
            />
          </label>
        </div>

        <div role="tablist" className="flex gap-2 px-6 pb-4">
          {TABS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "h-11 rounded-full border px-5 text-[15px] font-semibold transition-colors",
                tab === key ? "bg-muted/70" : "hover:bg-accent/50",
              )}
            >
              {t(`messages.${key}`)}
            </button>
          ))}
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-24">
          <p className="text-muted-foreground text-[22px] font-medium">
            {t(tab === "inbox" ? "messages.noMessages" : "messages.noRequests")}
          </p>
        </div>
      </div>

      {/* Khung phải: trạng thái trống, ẩn trên màn hình hẹp */}
      <div className="hidden flex-col items-center justify-center px-6 text-center lg:flex">
        <span className="bg-muted flex size-27.5 items-center justify-center rounded-full">
          <Send className="text-muted-foreground size-12" strokeWidth={1.5} />
        </span>
        <h2 className="text-muted-foreground mt-8 text-[26px] font-medium">
          {t("messages.emptyTitle")}
        </h2>
        <p className="text-muted-foreground mt-1 text-[17px]">
          {t("messages.emptyDesc")}
        </p>
        <button
          type="button"
          onClick={comingSoon}
          className="bg-foreground text-background mt-6 h-12 rounded-xl px-6 text-[17px] font-semibold transition-opacity hover:opacity-90"
        >
          {t("messages.newMessage")}
        </button>
      </div>
    </div>
  );
}

export default Messages;
