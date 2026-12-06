import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function TextField({
  id,
  label,
  error,
  registration,
  type = "text",
  ...props
}) {
  const { t } = useTranslation();

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        aria-invalid={!!error}
        {...registration}
        {...props}
      />
      {error && (
        <p className="text-destructive text-sm">
          {/* Lỗi từ zod là key dịch, lỗi từ server là chuỗi thô */}
          {t(error.message, { defaultValue: error.message })}
        </p>
      )}
    </div>
  );
}

export default TextField;
