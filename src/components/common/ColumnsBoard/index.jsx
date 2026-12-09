import { useEffect, useRef } from "react";
import AddColumnButton from "@/components/common/ColumnMenu/AddColumnButton";
import useColumns from "@/hooks/useColumns";
import { ColumnContext } from "@/providers/ColumnProvider/ColumnContext";
import { COLUMN_COMPONENTS } from "./registry";

const OVERLAY_SELECTOR =
  "[role='dialog'], [role='menu'], [role='listbox'], [data-radix-popper-content-wrapper]";

// Không chuyển cuộn dọc khi con trỏ ở các vùng tự cuộn
const IGNORE_SELECTOR = `[data-column-scroll], aside, textarea, ${OVERLAY_SELECTOR}`;

const toPixels = (value, deltaMode) => (deltaMode === 1 ? value * 16 : value);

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
      if (e.defaultPrevented || e.ctrlKey) return;
      if (document.body.hasAttribute("data-scroll-locked")) return; // đang mở modal
      if (e.target instanceof Element && e.target.closest(OVERLAY_SELECTOR))
        return;

      // Shift + lăn chuột: cuộn bảng theo chiều ngang (kể cả khi đang ở trên một cột)
      if (e.shiftKey) {
        const board = boardRef.current;
        if (!board) return;
        // Windows thường báo deltaY, macOS báo deltaX khi giữ Shift
        const delta = toPixels(e.deltaY || e.deltaX, e.deltaMode);
        const before = board.scrollLeft;
        board.scrollLeft += delta;
        if (board.scrollLeft !== before) e.preventDefault();
        return;
      }

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // vuốt ngang bằng touchpad
      if (e.target instanceof Element && e.target.closest(IGNORE_SELECTOR))
        return;

      // Lăn chuột ở vùng trống: cuộn cột đang hoạt động (mặc định home)
      const el = (scrollers.get(activeKey.current) ?? scrollers.get("home"))
        ?.current;
      if (!el) return;

      const delta = toPixels(e.deltaY, e.deltaMode);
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
