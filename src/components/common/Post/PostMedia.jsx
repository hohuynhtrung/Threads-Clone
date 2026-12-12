import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const VIDEO_REGEX = /\.(mp4|webm|mov)(\?.*)?$/i;

function MediaItem({ url, wrapperClass, className, onOpen }) {
  if (VIDEO_REGEX.test(url)) {
    return (
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        className={cn(wrapperClass, className)}
      />
    );
  }

  const img = <img src={url} alt="" loading="lazy" className={className} />;
  if (!onOpen) return <div className={wrapperClass}>{img}</div>;

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(wrapperClass, "cursor-zoom-in")}
    >
      {img}
    </button>
  );
}

function PostMedia({ urls = [], compact = false, post }) {
  const navigate = useNavigate();
  if (!urls.length) return null;

  const open = (index) =>
    post
      ? () =>
          navigate(
            `${ROUTES.postMedia(post.user.username, post.id)}?i=${index}`,
          )
      : undefined;

  if (urls.length === 1) {
    return (
      <div className="mt-3">
        <MediaItem
          url={urls[0]}
          wrapperClass="block max-w-full"
          className={cn(
            "w-auto max-w-full rounded-xl border",
            compact ? "max-h-64" : "max-h-120",
          )}
          onOpen={open(0)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mt-3 flex snap-x gap-2 overflow-x-auto",
        !compact && "-mr-5 pr-5",
      )}
    >
      {urls.map((url, index) => (
        <MediaItem
          key={url}
          url={url}
          wrapperClass="max-w-[80%] shrink-0 snap-start"
          className={cn(
            "w-auto max-w-full rounded-xl border",
            compact ? "h-40" : "h-64",
          )}
          onOpen={open(index)}
        />
      ))}
    </div>
  );
}

export default PostMedia;
