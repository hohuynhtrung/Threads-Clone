import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthField from "@/components/common/AuthField";
import AuthStatus from "@/components/common/AuthStatus";
import { ROUTES } from "@/constants/routes";
import authService from "@/services/authService";
import { forgotPasswordSchema } from "@/validations/authSchema";
import getApiError from "@/utils/getApiError";
import applyServerErrors from "@/utils/applyServerErrors";

const buttonClass = "h-[54px] w-full rounded-xl text-[15px] font-semibold";

function ForgotPassword() {
  const { t } = useTranslation();
  const [sentTo, setSentTo] = useState(null); // email đã gửi thành công

  const {
    register,
    handleSubmit,
    setError,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const isEmpty = !watch("email")?.trim();

  const onSubmit = async (values) => {
    try {
      await authService.forgotPassword(values);
      setSentTo(values.email);
    } catch (error) {
      applyServerErrors(getApiError(error), setError, ["email"]);
    }
  };

  const handleTryAnother = () => {
    reset();
    setSentTo(null);
  };

  if (sentTo) {
    return (
      <AuthStatus
        icon={MailCheck}
        title={t("auth.forgotSentTitle")}
        description={t("auth.forgotSentDesc", { email: sentTo })}
      >
        <Button asChild className={buttonClass}>
          <Link to={ROUTES.LOGIN}>{t("auth.backToLogin")}</Link>
        </Button>
        <button
          type="button"
          onClick={handleTryAnother}
          className="text-muted-foreground hover:text-foreground text-[13px]"
        >
          {t("auth.tryAnotherEmail")}
        </button>
      </AuthStatus>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-center text-[17px] font-semibold">
        {t("auth.forgotTitle")}
      </h1>
      <p className="text-muted-foreground mb-5 text-center text-sm">
        {t("auth.forgotDesc")}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <AuthField
          id="email"
          type="email"
          placeholder={t("auth.email")}
          autoComplete="email"
          autoFocus
          registration={register("email")}
          error={errors.email}
        />
        <Button
          type="submit"
          className={`${buttonClass} mt-1`}
          disabled={isEmpty || isSubmitting}
        >
          {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
          {t("auth.send")}
        </Button>
      </form>

      <div className="mt-5 text-center">
        <Link
          to={ROUTES.LOGIN}
          className="text-muted-foreground hover:text-foreground text-[13px]"
        >
          {t("auth.backToLogin")}
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
