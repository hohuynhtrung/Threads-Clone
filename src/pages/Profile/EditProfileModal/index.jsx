import { Dialog, DialogContent } from "@/components/ui/dialog";
import EditProfileForm from "./EditProfileForm";

function EditProfileModal({ open, onOpenChange, user }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-140 [&>button]:hidden">
        <EditProfileForm user={user} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}

export default EditProfileModal;
