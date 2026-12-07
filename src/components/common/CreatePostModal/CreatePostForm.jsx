import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  ChevronRight,
  CircleEllipsis,
  FileText,
  Loader2,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { closeCreatePost } from "@/store/slices/uiSlice";
import QuotedPost from "@/components/common/Post/QuotedPost";
import { createPost, quotePost } from "@/store/slices/feedSlice";
import { bumpRepostsCount } from "@/store/slices/interactionSlice";
import { POST_MAX_LENGTH, createPostSchema } from "@/validations/postSchema";
import applyServerErrors from "@/utils/applyServerErrors";
import MediaPreview from "./MediaPreview";
import Toolbar from "./Toolbar";

const MAX_MEDIA = 10;

function CreatePostForm() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const quoteTarget = useSelector((state) => state.ui.quoteTarget);

  const [files, setFiles] = useState([]);
  const filesRef = useRef([]);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createPostSchema),
    defaultValues: { content: "" },
  });

  const { ref: formRef, onChange, ...contentField } = register("content");
  const content = watch("content");
  const length = content.length;
  const isOver = length > POST_MAX_LENGTH;
  const hasContent = content.trim().length > 0 || files.length > 0;
  const canPost = (hasContent || !!quoteTarget) && !isOver && !isSubmitting;

  // Giải phóng URL tạm của ảnh khi đóng modal
  useEffect(() => {
    filesRef.current = files;
  }, [files]);
  useEffect(
    () => () =>
      filesRef.current.forEach((item) => URL.revokeObjectURL(item.url)),
    [],
  );

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  const handlePickFiles = (e) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = ""; // cho phép chọn lại cùng một file

    const room = MAX_MEDIA - files.length;
    if (picked.length > room)
      toast.error(t("createPost.maxMedia", { count: MAX_MEDIA }));

    const next = picked.slice(0, Math.max(room, 0)).map((file) => ({
      id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
      file,
      url: URL.createObjectURL(file),
      isVideo: file.type.startsWith("video/"),
    }));
    setFiles((prev) => [...prev, ...next]);
  };

  const handleRemoveFile = (id) => {
    setFiles((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleCancel = () => {
    if (hasContent && !window.confirm(t("createPost.discardConfirm"))) return;
    dispatch(closeCreatePost());
  };

  const onSubmit = async (values) => {
    const payload = {
      content: values.content.trim(),
      media: files.map((item) => item.file),
    };

    try {
      if (quoteTarget) {
        await dispatch(quotePost({ post: quoteTarget, ...payload })).unwrap();
        dispatch(bumpRepostsCount(quoteTarget));
      } else {
        await dispatch(createPost(payload)).unwrap();
      }

      toast.success(t("createPost.success"));
      dispatch(closeCreatePost());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      applyServerErrors(err, setError, ["content"]);
    }
  };

  const comingSoon = () => toast.info(t("common.comingSoon"));

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Header */}
      <div className="relative flex h-15 items-center justify-between border-b px-6">
        <button
          type="button"
          onClick={handleCancel}
          className="text-[15px] hover:opacity-70"
        >
          {t("createPost.cancel")}
        </button>

        <DialogTitle className="absolute left-1/2 -translate-x-1/2 text-[15px] font-semibold">
          {t("createPost.title")}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {t("createPost.description")}
        </DialogDescription>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={t("createPost.drafts")}
            onClick={comingSoon}
            className="hover:bg-accent/60 flex size-9 items-center justify-center rounded-full"
          >
            <FileText className="size-6" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label={t("nav.more")}
            onClick={comingSoon}
            className="hover:bg-accent/60 flex size-9 items-center justify-center rounded-full"
          >
            <CircleEllipsis className="size-6" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Nội dung */}
      <div className="max-h-[60vh] overflow-y-auto px-6 pt-5">
        <div className="flex gap-3">
          <div className="flex flex-col items-center">
            <UserAvatar user={user} className="size-10" />
            <span className="bg-border mt-2 w-0.5 flex-1 rounded-full" />
          </div>

          <div className="min-w-0 flex-1 pb-2">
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
              {...contentField}
              ref={(el) => {
                formRef(el);
                textareaRef.current = el;
              }}
              onChange={(e) => {
                onChange(e);
                resizeTextarea();
              }}
              rows={1}
              autoFocus
              placeholder={
                quoteTarget
                  ? t("createPost.quotePlaceholder")
                  : t("feed.composerPlaceholder")
              }
              aria-label={t("createPost.title")}
              className="placeholder:text-muted-foreground mt-0.5 block max-h-72 w-full resize-none bg-transparent text-[15px] leading-[1.4] outline-none"
            />

            {errors.content && (
              <p className="text-destructive mt-1 text-[13px]">
                {t(errors.content.message, {
                  defaultValue: errors.content.message,
                  count: POST_MAX_LENGTH,
                })}
              </p>
            )}

            <MediaPreview files={files} onRemove={handleRemoveFile} />

            <Toolbar
              onPickMedia={() => fileInputRef.current?.click()}
              disabled={files.length >= MAX_MEDIA}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              hidden
              onChange={handlePickFiles}
            />
            {quoteTarget && <QuotedPost post={quoteTarget} />}
          </div>
        </div>

        {/* Thêm vào chuỗi (chưa hỗ trợ) */}
        <button
          type="button"
          onClick={comingSoon}
          className="text-muted-foreground flex items-center gap-3 pt-1 pb-4 text-[15px] opacity-70"
        >
          <UserAvatar user={user} className="mx-2.5 size-5" />
          {t("createPost.addToThread")}
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 pt-2 pb-5">
        <div className="text-muted-foreground flex items-center gap-4 text-[15px]">
          <button
            type="button"
            onClick={comingSoon}
            className="hover:text-foreground flex items-center gap-2"
          >
            <SlidersHorizontal className="size-5" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t("createPost.options")}</span>
          </button>
          <button
            type="button"
            onClick={comingSoon}
            className="hover:text-foreground flex items-center gap-2"
          >
            <Star className="size-5" strokeWidth={1.75} />
            <span className="hidden sm:inline">{t("createPost.friends")}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          {length > POST_MAX_LENGTH - 100 && (
            <span
              className={cn(
                "text-[13px]",
                isOver ? "text-destructive" : "text-muted-foreground",
              )}
            >
              {POST_MAX_LENGTH - length}
            </span>
          )}
          <button
            type="submit"
            disabled={!canPost}
            className="bg-foreground text-background flex h-10 min-w-21 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
          >
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {t("feed.post")}
          </button>
        </div>
      </div>
    </form>
  );
}

export default CreatePostForm;
