import { useSelector } from "react-redux";
import { selectPostContent } from "@/store/slices/interactionSlice";

export default function usePostContent(post) {
  return useSelector((state) => selectPostContent(state, post));
}
