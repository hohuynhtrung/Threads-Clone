import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthField from "@/components/common/AuthField";
import AuthDivider from "@/components/common/AuthDivider";
import { ROUTES } from "@/constants/routes";
import { login } from "@/store/slices/authSlice";
import { loginSchema } from "@/validations/authSchema";
import applyServerErrors from "@/utils/applyServerErrors";

const buttonClass = "h-[54px] w-full rounded-xl text-[15px] font-semibold";

function Login() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: "", password: "" },
  });

  const [loginValue, password] = watch(["login", "password"]);
  const isEmpty = !loginValue?.trim() || !password;

  const onSubmit = async (values) => {
    try {
      // Thành công -> GuestRoute tự chuyển hướng
      await dispatch(login(values)).unwrap();
    } catch (err) {
      applyServerErrors(err, setError, ["login", "password"]);
    }
  };

  return (
    <div>
      <h1 className="mb-5 text-center text-[15px] font-semibold">
        {t("auth.loginHeading")}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <AuthField
          id="login"
          placeholder={t("auth.loginField")}
          autoComplete="username"
          autoFocus
          registration={register("login")}
          error={errors.login}
        />
        <AuthField
          id="password"
          type="password"
          placeholder={t("auth.password")}
          autoComplete="current-password"
          registration={register("password")}
          error={errors.password}
        />
        <Button
          type="submit"
          className={`${buttonClass} mt-1`}
          disabled={isEmpty || isSubmitting}
        >
          {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
          {t("auth.loginButton")}
        </Button>
      </form>

      <div className="mt-5 text-center">
        <Link
          to={ROUTES.FORGOT_PASSWORD}
          className="text-muted-foreground hover:text-foreground text-[13px]"
        >
          {t("auth.forgotPassword")}
        </Link>
      </div>

      <AuthDivider className="my-5" />

      <Button asChild variant="outline" className={buttonClass}>
        <Link to={ROUTES.REGISTER}>{t("auth.createAccount")}</Link>
      </Button>
    </div>
  );
}

export default Login;
