import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";

function AuthField({
  id,
  placeholder,
  error,
  registration,
  type = "text",
  ...props
}) {
  const { t } = useTranslation();

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="bg-muted/40 h-13.5 rounded-xl px-4 text-[15px] shadow-none md:text-[15px]"
        {...registration}
        {...props}
      />
      {error && (
        <p className="text-destructive mt-1.5 px-1 text-[13px]">
          {t(error.message, { defaultValue: error.message })}
        </p>
      )}
    </div>
  );
}

export default AuthField;
