import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import { ROUTES } from "@/constants/routes";
import postService from "@/services/postService";
import { POST_MAX_LENGTH, createPostSchema } from "@/validations/postSchema";
import applyServerErrors from "@/utils/applyServerErrors";
import getApiError from "@/utils/getApiError";
import { useDispatch } from "react-redux";
import { openLoginPrompt } from "@/store/slices/uiSlice";

function ReplyBox({ post, onCreated }) {
  const { t } = useTranslation();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const textareaRef = useRef(null);
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: { content: "" },
  });

  const { ref: formRef, onChange, ...field } = register("content");
  const content = watch("content");
  const canPost =
    content.trim().length > 0 &&
    content.length <= POST_MAX_LENGTH &&
    !isSubmitting;

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const onSubmit = async (values) => {
    try {
      const res = await postService.createReply(post.id, {
        content: values.content.trim(),
      });
      onCreated(res.data);
      reset();
      resize();
      toast.success(t("postDetail.replySuccess"));
    } catch (error) {
      applyServerErrors(getApiError(error), setError, ["content"]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="px-5 pb-4">
        <button
          type="button"
          onClick={() => dispatch(openLoginPrompt())}
          className="bg-muted/50 text-muted-foreground block w-full rounded-full border px-5 py-3 text-left text-[15px]"
        >
          {t("postDetail.loginToReply")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="px-5 pb-4">
      <div className="bg-muted/50 focus-within:ring-foreground/10 flex items-end gap-3 rounded-3xl border px-3 py-2 focus-within:ring-2">
        <UserAvatar user={user} className="mb-0.5 size-8" />

        <textarea
          {...field}
          ref={(el) => {
            formRef(el);
            textareaRef.current = el;
          }}
          onChange={(e) => {
            onChange(e);
            resize();
          }}
          onKeyDown={(e) => {
            // Ctrl/Cmd + Enter để gửi
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter")
              handleSubmit(onSubmit)();
          }}
          rows={1}
          placeholder={t("postDetail.replyTo", {
            username: post.user.username,
          })}
          aria-label={t("postDetail.replyTo", { username: post.user.username })}
          className="placeholder:text-muted-foreground max-h-40 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-[1.4] outline-none"
        />

        {content.trim().length > 0 && (
          <button
            type="submit"
            disabled={!canPost}
            className="bg-foreground text-background mb-0.5 flex h-8 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-30"
          >
            {isSubmitting && <Loader2 className="size-3.5 animate-spin" />}
            {t("feed.post")}
          </button>
        )}
      </div>

      {errors.content && (
        <p className="text-destructive mt-1.5 px-3 text-[13px]">
          {t(errors.content.message, {
            defaultValue: errors.content.message,
            count: POST_MAX_LENGTH,
          })}
        </p>
      )}
    </form>
  );
}

export default ReplyBox;
