import { useTranslation } from "react-i18next";

function FieldRow({
  id,
  label,
  error,
  registration,
  multiline = false,
  ...props
}) {
  const { t } = useTranslation();
  const Tag = multiline ? "textarea" : "input";

  return (
    <div className="border-b py-3">
      <label htmlFor={id} className="block text-[13px] font-semibold">
        {label}
      </label>
      <Tag
        id={id}
        {...(multiline && { rows: 2 })}
        {...registration}
        {...props}
        className="placeholder:text-muted-foreground mt-1 block w-full resize-none bg-transparent text-[15px] outline-none"
      />
      {error && (
        <p className="text-destructive mt-1 text-[13px]">
          {t(error.message, { defaultValue: error.message, count: 150 })}
        </p>
      )}
    </div>
  );
}

export default FieldRow;
