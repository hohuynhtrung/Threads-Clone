import NavItem from "./NavItem";

function BottomNav({ items }) {
  return (
    <nav className="bg-background/90 fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      {items.map((item) => (
        <NavItem key={item.key} item={item} className="size-14" />
      ))}
    </nav>
  );
}

export default BottomNav;
