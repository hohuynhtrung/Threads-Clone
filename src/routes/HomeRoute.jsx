import ColumnsBoard from "@/components/common/ColumnsBoard";
import useBoardMode from "@/hooks/useBoardMode";
import Home from "@/pages/Home";

function HomeRoute() {
  const { enabled } = useBoardMode();
  return enabled ? <ColumnsBoard /> : <Home />;
}

export default HomeRoute;
