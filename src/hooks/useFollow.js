import { useDispatch, useSelector } from "react-redux";
import {
  selectIsFollowed,
  toggleFollow,
} from "@/store/slices/interactionSlice";
import useRequireAuth from "@/hooks/useRequireAuth";

export default function useFollow(user, defaultFollowed) {
  const dispatch = useDispatch();
  const requireAuth = useRequireAuth();
  const isFollowed = useSelector((state) =>
    selectIsFollowed(state, user, defaultFollowed),
  );
  const isMe = useSelector((state) => state.auth.user?.id === user.id);

  return {
    isFollowed,
    isMe,
    toggle: () =>
      requireAuth(() => dispatch(toggleFollow(user, defaultFollowed))),
  };
}
