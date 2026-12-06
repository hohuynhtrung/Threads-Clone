import FollowSuggestions from "./FollowSuggestions";
import SearchBox from "./SearchBox";
import TrendingNow from "./TrendingNow";

function RightSidebar() {
  return (
    <aside className="fixed inset-y-0 right-0 z-20 hidden w-95 overflow-y-auto px-6 pb-10 scrollbar-none xl:block [&::-webkit-scrollbar]:hidden">
      <div className="bg-background sticky top-0 z-10 pt-5 pb-2">
        <SearchBox />
      </div>
      <TrendingNow />
      <FollowSuggestions />
    </aside>
  );
}

export default RightSidebar;
