import { useEffect, useRef } from "react";
import AddColumnButton from "@/components/common/ColumnMenu/AddColumnButton";
import useColumns from "@/hooks/useColumns";
import { ColumnContext } from "@/providers/ColumnProvider/ColumnContext";
import { COLUMN_COMPONENTS } from "./registry";

// Không chuyển cuộn khi con trỏ đang ở các vùng này (chúng tự xử lý cuộn)
const IGNORE_SELECTOR =
  "[data-column-scroll], aside, [role='dialog'], [role='menu'], [role='listbox'], [data-radix-popper-content-wrapper], textarea";

function ColumnShell({ columnKey, scrollers, activeKey }) {
  const scrollRef = useRef(null);
  const Component = COLUMN_COMPONENTS[columnKey];

  // Đăng ký vùng cuộn để bảng chuyển tiếp thao tác lăn chuột
  useEffect(() => {
    scrollers.set(columnKey, scrollRef);
    return () => scrollers.delete(columnKey);
  }, [scrollers, columnKey]);

  return (
    <ColumnContext.Provider value={{ columnKey, scrollRef }}>
      <section
        data-column={columnKey}
        onMouseEnter={() => {
          activeKey.current = columnKey;
        }}
        className="h-full w-155 shrink-0"
      >
        <Component />
      </section>
    </ColumnContext.Provider>
  );
}

function ColumnsBoard() {
  const { keys } = useColumns();
  const boardRef = useRef(null);
  const scrollers = useRef(new Map()).current;
  const activeKey = useRef("home");
  const prevCount = useRef(keys.length);

  // Lăn chuột ở vùng trống (khe giữa các cột, tiêu đề...) thì cuộn cột đang hoạt động
  useEffect(() => {
    const onWheel = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.body.hasAttribute("data-scroll-locked")) return;
      if (e.target instanceof Element && e.target.closest(IGNORE_SELECTOR))
        return;

      const el = (scrollers.get(activeKey.current) ?? scrollers.get("home"))
        ?.current;
      if (!el) return;

      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const before = el.scrollTop;
      el.scrollTop += delta;
      if (el.scrollTop !== before) e.preventDefault();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [scrollers]);

  // Thêm cột mới thì trượt sang cuối để thấy ngay
  useEffect(() => {
    if (keys.length > prevCount.current) {
      boardRef.current?.scrollTo({
        left: boardRef.current.scrollWidth,
        behavior: "smooth",
      });
    }
    prevCount.current = keys.length;
  }, [keys.length]);

  // Cột bị xóa mà đang là cột hoạt động thì quay về home
  useEffect(() => {
    if (!keys.includes(activeKey.current)) activeKey.current = "home";
  }, [keys]);

  return (
    <div
      ref={boardRef}
      className="flex h-dvh gap-4 overflow-x-auto overflow-y-hidden px-4"
    >
      {keys.map((key) => (
        <ColumnShell
          key={key}
          columnKey={key}
          scrollers={scrollers}
          activeKey={activeKey}
        />
      ))}

      <div className="flex w-14 shrink-0 items-center justify-center self-center">
        <AddColumnButton />
      </div>
    </div>
  );
}

export default ColumnsBoard;
