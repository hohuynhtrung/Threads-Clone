import { toast } from "sonner";
import i18n from "@/config/i18n";

export default function applyServerErrors(err, setError, fields) {
  let applied = false;

  if (err?.errors) {
    Object.entries(err.errors).forEach(([field, messages]) => {
      if (fields.includes(field)) {
        const message = Array.isArray(messages) ? messages[0] : messages;
        setError(field, { type: "server", message });
        applied = true;
      }
    });
  }

  if (!applied) toast.error(err?.message || i18n.t("common.error"));
}
