import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import UserAvatar from "@/components/common/UserAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function AvatarPicker({ user, src, onPick, onRemove }) {
  const { t } = useTranslation();
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // cho phép chọn lại cùng một file
    if (!file) return;

    if (!file.type.startsWith("image/"))
      return toast.error(t("editProfile.notImage"));
    if (file.size > MAX_SIZE) return toast.error(t("editProfile.tooLarge"));
    onPick(file);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label={t("editProfile.changePhoto")}
            className="focus-visible:ring-ring shrink-0 rounded-full outline-none focus-visible:ring-2"
          >
            <UserAvatar
              user={{ ...user, avatar_url: src }}
              className="size-14"
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60">
          <DropdownMenuItem onClick={() => inputRef.current?.click()}>
            {t("editProfile.uploadPicture")}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            disabled={!src}
            onClick={onRemove}
            className="text-red-500 focus:text-red-500"
          >
            {t("editProfile.removePicture")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleChange}
      />
    </>
  );
}

export default AvatarPicker;
