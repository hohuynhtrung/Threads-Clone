import { cn } from "@/lib/utils";

const VIDEO_REGEX = /\.(mp4|webm|mov)(\?.*)?$/i;

function MediaItem({ url, className }) {
  if (VIDEO_REGEX.test(url)) {
    return (
      <video
        src={url}
        controls
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return <img src={url} alt="" loading="lazy" className={className} />;
}

// compact: dùng trong khung bài trích dẫn (nhỏ hơn, không tràn lề)
function PostMedia({ urls = [], compact = false }) {
  if (!urls.length) return null;

  if (urls.length === 1) {
    return (
      <div className="mt-3">
        <MediaItem
          url={urls[0]}
          className={cn(
            "w-auto max-w-full rounded-xl border",
            compact ? "max-h-64" : "max-h-[480px]",
          )}
        />
      </div>
    );
  }

  // Nhiều ảnh: cuộn ngang
  return (
    <div
      className={cn(
        "mt-3 flex snap-x gap-2 overflow-x-auto",
        !compact && "-mr-5 pr-5",
      )}
    >
      {urls.map((url) => (
        <MediaItem
          key={url}
          url={url}
          className={cn(
            "w-auto max-w-[80%] shrink-0 snap-start rounded-xl border",
            compact ? "h-40" : "h-64",
          )}
        />
      ))}
    </div>
  );
}

export default PostMedia;
