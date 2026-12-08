import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { updateProfile } from "@/store/slices/authSlice";
import { BIO_MAX_LENGTH, editProfileSchema } from "@/validations/profileSchema";
import applyServerErrors from "@/utils/applyServerErrors";
import AvatarPicker from "./AvatarPicker";
import FieldRow from "./FieldRow";
import LinkRow from "./LinkRow";
import PrivacyRow from "./PrivacyRow";
import SwitchRow from "./SwitchRow";

function EditProfileForm({ user, onClose }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [avatarFile, setAvatarFile] = useState(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);

  const previewUrl = useMemo(
    () => (avatarFile ? URL.createObjectURL(avatarFile) : null),
    [avatarFile],
  );
  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  const shownAvatar = removeAvatar
    ? null
    : (previewUrl ?? user.avatar_url ?? null);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      name: user.name ?? "",
      username: user.username ?? "",
      bio: user.bio ?? "",
      is_private: !!user.is_private,
    },
  });

  const isPrivate = watch("is_private");

  const handlePick = (file) => {
    setAvatarFile(file);
    setRemoveAvatar(false);
  };

  const handleRemove = () => {
    setAvatarFile(null);
    setRemoveAvatar(true);
  };

  const onSubmit = async (values) => {
    try {
      const updated = await dispatch(
        updateProfile({
          ...values,
          name: values.name.trim(),
          username: values.username.trim(),
          avatar: avatarFile,
          removeAvatar: removeAvatar && !!user.avatar_url,
        }),
      ).unwrap();

      toast.success(t("editProfile.success"));
      onClose();
      if (updated.username !== user.username) {
        navigate(ROUTES.profile(updated.username), { replace: true });
      }
    } catch (err) {
      applyServerErrors(err, setError, [
        "name",
        "username",
        "bio",
        "avatar",
        "is_private",
      ]);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
    >
      <DialogTitle className="sr-only">{t("profile.editProfile")}</DialogTitle>
      <DialogDescription className="sr-only">
        {t("editProfile.description")}
      </DialogDescription>

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-5">
        <div className="flex items-start gap-4 border-b">
          <div className="min-w-0 flex-1">
            <label htmlFor="name" className="block text-[13px] font-semibold">
              {t("editProfile.name")}
            </label>
            <input
              id="name"
              {...register("name")}
              className="mt-1 mb-3 block w-full bg-transparent text-[15px] outline-none"
            />
            {errors.name && (
              <p className="text-destructive mb-2 text-[13px]">
                {t(errors.name.message, {
                  defaultValue: errors.name.message,
                  count: 50,
                })}
              </p>
            )}
          </div>
          <AvatarPicker
            user={user}
            src={shownAvatar}
            onPick={handlePick}
            onRemove={handleRemove}
          />
        </div>

        <FieldRow
          id="username"
          label={t("editProfile.username")}
          registration={register("username")}
          error={errors.username}
          autoComplete="off"
        />
        <FieldRow
          id="bio"
          label={t("editProfile.bio")}
          registration={register("bio")}
          error={errors.bio}
          placeholder={t("editProfile.bioPlaceholder")}
          maxLength={BIO_MAX_LENGTH + 50}
          multiline
        />

        <LinkRow
          label={t("editProfile.interests")}
          placeholder={t("editProfile.addInterests")}
        />
        <LinkRow label={t("editProfile.links")} />
        <LinkRow
          label={t("editProfile.featured")}
          placeholder={t("editProfile.featuredHint")}
        />

        <SwitchRow label={t("editProfile.instagramBadge")} />
        <SwitchRow
          label={t("editProfile.recentViews")}
          description={t("editProfile.recentViewsDesc")}
        />

        <PrivacyRow
          value={isPrivate}
          onChange={(v) => setValue("is_private", v)}
        />
      </div>

      <div className="border-t px-6 py-5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-foreground text-background flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[15px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting && <Loader2 className="size-4 animate-spin" />}
          {t("editProfile.done")}
        </button>
      </div>
    </form>
  );
}

export default EditProfileForm;
