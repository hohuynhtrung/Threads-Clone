import { useDispatch, useSelector } from "react-redux";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { closeEditPost } from "@/store/slices/uiSlice";
import EditPostForm from "./EditPostForm";

function EditPostModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.ui.editPostOpen);
  const post = useSelector((state) => state.ui.editTarget);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => !value && dispatch(closeEditPost())}
    >
      <DialogContent
        showCloseButton={false}
        className="gap-0 rounded-3xl p-0 sm:max-w-155 [&>button]:hidden"
      >
        {post && <EditPostForm key={post.id} post={post} />}
      </DialogContent>
    </Dialog>
  );
}

export default EditPostModal;
