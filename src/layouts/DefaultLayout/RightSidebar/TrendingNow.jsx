import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { TRENDING_MOCK } from "@/constants/trending";
import { ROUTES } from "@/constants/routes";
import formatCount from "@/utils/formatCount";

function TrendingNow() {
  const { t } = useTranslation();

  return (
    <section className="mt-6">
      <h2>
        <span className="inline-block -rotate-1 bg-yellow-300 px-1.5 text-xl font-semibold text-black">
          {t("rightbar.trendingTitle")}
        </span>
      </h2>
      <p className="text-muted-foreground mt-1 text-sm">
        {t("rightbar.trendingDesc")}
      </p>

      <ul className="mt-5 space-y-6">
        {TRENDING_MOCK.map((item) => (
          <li key={item.id}>
            <Link
              to={`${ROUTES.SEARCH}?q=${encodeURIComponent(item.title)}`}
              className="block hover:opacity-80"
            >
              <h3 className="text-[17px] leading-snug font-semibold">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1 line-clamp-2 text-[15px]">
                {item.summary}
              </p>
              <span className="bg-muted mt-2 inline-block rounded-lg px-2.5 py-1 text-xs font-medium">
                {t("rightbar.posts", { value: formatCount(item.postsCount) })}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => {}}
        className="text-muted-foreground hover:text-foreground mt-6 text-lg"
      >
        {t("rightbar.showMore")}
      </button>
    </section>
  );
}

export default TrendingNow;
