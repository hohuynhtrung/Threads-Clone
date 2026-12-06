import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import AuthField from "@/components/common/AuthField";
import AuthDivider from "@/components/common/AuthDivider";
import { ROUTES } from "@/constants/routes";
import { register as registerUser } from "@/store/slices/authSlice";
import { registerSchema } from "@/validations/authSchema";
import applyServerErrors from "@/utils/applyServerErrors";

const FIELDS = ["username", "email", "password", "password_confirmation"];
const buttonClass = "h-[54px] w-full rounded-xl text-[15px] font-semibold";

function Register() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  const isEmpty = Object.values(watch()).some((value) => !value?.trim());

  const onSubmit = async (values) => {
    try {
      const user = await dispatch(registerUser(values)).unwrap();
      // Có user -> server đã trả token, GuestRoute tự chuyển hướng.
      // Không có -> báo thành công và đưa sang trang đăng nhập.
      if (!user) {
        toast.success(t("auth.registerSuccess"));
        navigate(ROUTES.LOGIN, { replace: true });
      }
    } catch (err) {
      applyServerErrors(err, setError, FIELDS);
    }
  };

  return (
    <div>
      <h1 className="mb-5 text-center text-[15px] font-semibold">
        {t("auth.registerHeading")}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <AuthField
          id="username"
          placeholder={t("auth.username")}
          autoComplete="username"
          autoFocus
          registration={register("username")}
          error={errors.username}
        />
        <AuthField
          id="email"
          type="email"
          placeholder={t("auth.email")}
          autoComplete="email"
          registration={register("email")}
          error={errors.email}
        />
        <AuthField
          id="password"
          type="password"
          placeholder={t("auth.password")}
          autoComplete="new-password"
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
          {t("auth.registerButton")}
        </Button>
      </form>

      <AuthDivider className="my-5" />

      <Button asChild variant="outline" className={buttonClass}>
        <Link to={ROUTES.LOGIN}>
          {t("auth.haveAccount")} {t("auth.loginButton")}
        </Link>
      </Button>
    </div>
  );
}

export default Register;
