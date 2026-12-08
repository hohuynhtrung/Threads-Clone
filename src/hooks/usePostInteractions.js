import { useDispatch, useSelector, shallowEqual } from "react-redux";
import {
  selectPostView,
  toggleLike,
  toggleRepost,
  toggleSave,
} from "@/store/slices/interactionSlice";
import useRequireAuth from "@/hooks/useRequireAuth";

export default function usePostInteractions(post) {
  const dispatch = useDispatch();
  const requireAuth = useRequireAuth();
  const view = useSelector(
    (state) => selectPostView(state, post),
    shallowEqual,
  );

  return {
    ...view,
    like: () => requireAuth(() => dispatch(toggleLike(post))),
    repost: () => requireAuth(() => dispatch(toggleRepost(post))),
    save: () => requireAuth(() => dispatch(toggleSave(post))),
  };
}
