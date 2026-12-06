import {
  AlignLeft,
  Clapperboard,
  Image as ImageIcon,
  MapPin,
  Music,
  Smile,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const COMING_SOON_TOOLS = [
  { key: "gif", icon: Clapperboard, labelKey: "createPost.gif" },
  { key: "emoji", icon: Smile, labelKey: "createPost.emoji" },
  { key: "poll", icon: AlignLeft, labelKey: "createPost.poll" },
  { key: "location", icon: MapPin, labelKey: "createPost.location" },
  { key: "music", icon: Music, labelKey: "createPost.music" },
];

const buttonClass =
  "text-muted-foreground hover:bg-accent/60 hover:text-foreground flex size-9 items-center justify-center rounded-full transition-colors disabled:opacity-40";

function Toolbar({ onPickMedia, disabled }) {
  const { t } = useTranslation();

  return (
    <div className="mt-2 -ml-2 flex items-center">
      <button
        type="button"
        aria-label={t("createPost.addMedia")}
        title={t("createPost.addMedia")}
        onClick={onPickMedia}
        disabled={disabled}
        className={buttonClass}
      >
        <ImageIcon className="size-5" strokeWidth={1.75} />
      </button>

      {COMING_SOON_TOOLS.map(({ key, icon: Icon, labelKey }) => (
        <button
          key={key}
          type="button"
          aria-label={t(labelKey)}
          title={t(labelKey)}
          onClick={() => toast.info(t("common.comingSoon"))}
          className={buttonClass}
        >
          <Icon className="size-5" strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}

export default Toolbar;
