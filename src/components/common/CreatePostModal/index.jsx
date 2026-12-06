import { useDispatch, useSelector } from "react-redux";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { closeCreatePost } from "@/store/slices/uiSlice";
import CreatePostForm from "./CreatePostForm";

function CreatePostModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.createPostOpen);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => !value && dispatch(closeCreatePost())}
    >
      <DialogContent
        // Ẩn nút X mặc định của Shadcn (đã có nút Cancel)
        className="gap-0 rounded-3xl p-0 sm:max-w-155 [&>button]:hidden"
        // Bấm ra ngoài không đóng, tránh mất bài đang viết. Vẫn đóng được bằng Cancel / Esc
        onInteractOutside={(e) => e.preventDefault()}
        // Để ô nhập tự nhận focus (autoFocus) thay vì nút đầu tiên
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <CreatePostForm />
      </DialogContent>
    </Dialog>
  );
}

export default CreatePostModal;
