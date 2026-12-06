import Logo from "@/components/common/Logo";
import MoreMenu from "./MoreMenu";

function MobileHeader() {
  return (
    <header className="bg-background/90 sticky top-0 z-20 flex h-14 items-center justify-center backdrop-blur md:hidden">
      <Logo />
      <div className="absolute right-2">
        <MoreMenu side="bottom" />
      </div>
    </header>
  );
}

export default MobileHeader;
