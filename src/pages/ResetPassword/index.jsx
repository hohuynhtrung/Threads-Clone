import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CircleCheck, Loader2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthField from "@/components/common/AuthField";
import AuthStatus from "@/components/common/AuthStatus";
import { ROUTES } from "@/constants/routes";
import authService from "@/services/authService";
import { resetPasswordSchema } from "@/validations/authSchema";
import getApiError from "@/utils/getApiError";
import applyServerErrors from "@/utils/applyServerErrors";

const buttonClass = "h-[54px] w-full rounded-xl text-[15px] font-semibold";

function ResetPassword() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [isDone, setIsDone] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", password_confirmation: "" },
  });

  const isEmpty = Object.values(watch()).some((value) => !value);

  const onSubmit = async (values) => {
    try {
      await authService.resetPassword({ token, ...values });
      setIsDone(true);
    } catch (error) {
      applyServerErrors(getApiError(error), setError, [
        "password",
        "password_confirmation",
      ]);
    }
  };

  // Link thiếu token
  if (!token) {
    return (
      <AuthStatus
        variant="error"
        icon={TriangleAlert}
        title={t("auth.invalidLinkTitle")}
        description={t("auth.invalidLinkDesc")}
      >
        <Button asChild className={buttonClass}>
          <Link to={ROUTES.FORGOT_PASSWORD}>{t("auth.requestNewLink")}</Link>
        </Button>
      </AuthStatus>
    );
  }

  // Đổi mật khẩu thành công
  if (isDone) {
    return (
      <AuthStatus
        icon={CircleCheck}
        title={t("auth.resetSuccessTitle")}
        description={t("auth.resetSuccessDesc")}
      >
        <Button asChild className={buttonClass}>
          <Link to={ROUTES.LOGIN} replace>
            {t("auth.loginButton")}
          </Link>
        </Button>
      </AuthStatus>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-center text-[17px] font-semibold">
        {t("auth.resetTitle")}
      </h1>
      <p className="text-muted-foreground mb-5 text-center text-sm">
        {t("auth.resetDesc")}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <AuthField
          id="password"
          type="password"
          placeholder={t("auth.newPassword")}
          autoComplete="new-password"
          autoFocus
          registration={register("password")}
          error={errors.password}
        />
        <AuthField
          id="password_confirmation"
          type="password"
          placeholder={t("auth.passwordConfirmation")}
          autoComplete="new-password"
          registration={register("password_confirmation")}
          error={errors.password_confirmation}
        />
        <Button
          type="submit"
          className={`${buttonClass} mt-1`}
          disabled={isEmpty || isSubmitting}
        >
          {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
          {t("auth.resetButton")}
        </Button>
      </form>
    </div>
  );
}

export default ResetPassword;
