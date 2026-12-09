import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  ChevronRight,
  CircleEllipsis,
  Ghost,
  Loader2,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import QuotedPost from "@/components/common/Post/QuotedPost";
import PostMedia from "@/components/common/Post/PostMedia";
import UserAvatar from "@/components/common/UserAvatar";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { editPost, selectPostContent } from "@/store/slices/interactionSlice";
import { closeEditPost } from "@/store/slices/uiSlice";
import { POST_MAX_LENGTH, createPostSchema } from "@/validations/postSchema";
import applyServerErrors from "@/utils/applyServerErrors";
import getApiError from "@/utils/getApiError";

function EditPostForm({ post }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const original = useSelector((state) => selectPostContent(state, post));
  const textareaRef = useRef(null);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: { content: original ?? "" },
  });

  const { ref: formRef, onChange, ...field } = register("content");
  const content = watch("content");
  const hasMedia = (post.media_urls?.length ?? 0) > 0;
  const changed = content.trim() !== (original ?? "").trim();
  const isOver = content.length > POST_MAX_LENGTH;
  const isEmpty = content.trim().length === 0 && !hasMedia;
  const canSubmit = changed && !isOver && !isEmpty && !isSubmitting;

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handleCancel = () => {
    if (changed && !window.confirm(t("editPost.discardConfirm"))) return;
    dispatch(closeEditPost());
  };

  const onSubmit = async (values) => {
    try {
      await dispatch(editPost(post, values.content.trim()));
      toast.success(t("editPost.success"));
      dispatch(closeEditPost());
    } catch (error) {
      applyServerErrors(getApiError(error), setError, ["content"]);
    }
  };

  const comingSoon = () => toast.info(t("common.comingSoon"));

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="relative flex h-15 items-center justify-between border-b px-6">
        <button
          type="button"
          onClick={handleCancel}
          className="text-[15px] hover:opacity-70"
        >
          {t("createPost.cancel")}
        </button>
        <DialogTitle className="absolute left-1/2 -translate-x-1/2 text-[15px] font-semibold">
          {t("editPost.title")}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {t("editPost.description")}
        </DialogDescription>
        <button
          type="button"
          aria-label={t("nav.more")}
          onClick={comingSoon}
          className="hover:bg-accent/60 flex size-9 items-center justify-center rounded-full"
        >
          <CircleEllipsis className="size-6" strokeWidth={1.75} />
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto px-6 pt-5 pb-2">
        <div className="flex gap-3">
          <UserAvatar user={user} className="size-10 self-start" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-[15px]">
              <span className="font-semibold">{user?.username}</span>
              <ChevronRight className="text-muted-foreground size-4" />
              <button
                type="button"
                onClick={comingSoon}
                className="text-muted-foreground hover:text-foreground"
              >
                {t("createPost.community")}
              </button>
            </div>

            <textarea
              {...field}
              ref={(el) => {
                formRef(el);
                textareaRef.current = el;
                if (el) requestAnimationFrame(resize);
              }}
              onChange={(e) => {
                onChange(e);
                resize();
              }}
              onFocus={(e) => {
                const end = e.target.value.length;
                e.target.setSelectionRange(end, end);
              }}
              rows={1}
              autoFocus
              aria-label={t("editPost.title")}
              className="mt-0.5 block max-h-72 w-full resize-none bg-transparent text-[15px] leading-[1.4] outline-none"
            />

            {errors.content && (
              <p className="text-destructive mt-1 text-[13px]">
                {t(errors.content.message, {
                  defaultValue: errors.content.message,
                  count: POST_MAX_LENGTH,
                })}
              </p>
            )}

            <PostMedia urls={post.media_urls} compact />
            {post.is_quote && post.original_post && (
              <QuotedPost post={post.original_post} />
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pt-3 pb-5">
        <button
          type="button"
          onClick={comingSoon}
          className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-[15px]"
        >
          <SlidersHorizontal className="size-5" strokeWidth={1.75} />
          {t("createPost.options")}
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={t("editPost.ghost")}
            title={t("editPost.ghost")}
            onClick={comingSoon}
            className="bg-muted text-muted-foreground flex h-9 w-17.5 items-center rounded-full px-1"
          >
            <span className="bg-background flex size-7 items-center justify-center rounded-full">
              <Ghost className="size-4" />
            </span>
          </button>

          <button
            type="submit"
            disabled={!canSubmit}
            className={cn(
              "bg-foreground text-background flex h-10 min-w-21 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-opacity hover:opacity-90",
              "disabled:cursor-not-allowed disabled:opacity-30",
            )}
          >
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {t("editPost.done")}
          </button>
        </div>
      </div>
    </form>
  );
}

export default EditPostForm;
