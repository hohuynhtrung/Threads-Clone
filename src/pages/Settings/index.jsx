import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import PageContainer from "@/components/common/PageContainer";
import { ROUTES } from "@/constants/routes";
import { deleteAccount } from "@/store/slices/authSlice";

function Settings() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await dispatch(deleteAccount()).unwrap();
      navigate(ROUTES.HOME, { replace: true });
      toast.success(t("settings.deleted"));
    } catch (error) {
      setDeleting(false);
      toast.error(error?.message || t("common.error"));
    }
  };

  return (
    <PageContainer title={t("settings.title")}>
      <section className="px-6 py-6">
        <h2 className="text-[17px] font-semibold">{t("settings.account")}</h2>

        <div className="mt-4 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-red-500" />
            <div>
              <p className="text-[15px] font-semibold">
                {t("settings.deleteTitle")}
              </p>
              <p className="text-muted-foreground mt-1 text-[13px]">
                {t("settings.deleteHint")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="h-11 shrink-0 rounded-xl border border-red-500/40 px-5 text-[15px] font-semibold text-red-500 hover:bg-red-500/10"
          >
            {t("settings.deleteAccount")}
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={t("settings.confirmTitle")}
        description={t("settings.confirmDesc")}
        cancelLabel={t("common.cancel")}
        confirmLabel={t("common.confirm")}
        loading={deleting}
        onConfirm={handleDelete}
      />
    </PageContainer>
  );
}

export default Settings;
