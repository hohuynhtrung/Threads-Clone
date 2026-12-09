import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { getColumnKeys } from "@/constants/columns";
import useRequireAuth from "@/hooks/useRequireAuth";
import { saveColumns } from "@/store/slices/columnsSlice";

export default function useColumns() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const requireAuth = useRequireAuth();
  const items = useSelector((state) => state.columns.items);
  const saving = useSelector((state) => state.columns.saving);
  const keys = useMemo(() => getColumnKeys(items), [items]);

  // Cập nhật lạc quan trong thunk, lỗi thì tự hoàn tác
  const commit = (next) =>
    requireAuth(async () => {
      try {
        await dispatch(saveColumns(next)).unwrap();
      } catch (error) {
        // Lần bấm bị bỏ qua vì đang lưu thì không báo lỗi
        if (error?.name === "ConditionError") return;
        toast.error(error?.message || t("common.error"));
      }
    });

  const addColumn = (key) => {
    if (!keys.includes(key)) commit([...keys, key]);
  };

  const removeColumn = (key) => {
    if (key !== "home") commit(keys.filter((k) => k !== key));
  };

  return { keys, saving, addColumn, removeColumn };
}
