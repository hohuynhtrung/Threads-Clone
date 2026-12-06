import { cn } from "@/lib/utils";

function AuthStatus({
  icon: Icon,
  title,
  description,
  variant = "success",
  children,
}) {
  return (
    <div className="text-center">
      <div
        className={cn(
          "mx-auto mb-4 flex size-14 items-center justify-center rounded-full",
          variant === "success" &&
            "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
          variant === "error" && "bg-destructive/15 text-destructive",
        )}
      >
        <Icon className="size-7" />
      </div>
      <h1 className="text-[17px] font-semibold">{title}</h1>
      {description && (
        <p className="text-muted-foreground mt-2 text-sm wrap-break-word">
          {description}
        </p>
      )}
      {children && <div className="mt-6 space-y-2">{children}</div>}
    </div>
  );
}

export default AuthStatus;
