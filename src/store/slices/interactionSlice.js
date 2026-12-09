import { createSlice } from "@reduxjs/toolkit";
import { toast } from "sonner";
import i18n from "@/config/i18n";
import postService from "@/services/postService";
import userService from "@/services/userService";
import { clearAuth, login, logout, register } from "@/store/slices/authSlice";
import getApiError from "@/utils/getApiError";

const initialState = {
  posts: {},
  users: {},
  muteNotices: {},
  deleted: {},
};

const slice = createSlice({
  name: "interactions",
  initialState,
  reducers: {
    patchPost(state, { payload: { id, ...patch } }) {
      state.posts[id] = { ...state.posts[id], ...patch };
    },
    patchUser(state, { payload: { id, isFollowed, ...patch } }) {
      state.users[id] = { isFollowed, ...state.users[id], ...patch };
    },
    showMuteNotice(state, { payload: postId }) {
      state.muteNotices[postId] = true;
    },
    hideMuteNotice(state, { payload: postId }) {
      delete state.muteNotices[postId];
    },
    markDeleted(state, { payload: postId }) {
      state.deleted[postId] = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, () => initialState)
      .addCase(register.fulfilled, () => initialState)
      .addCase(logout.fulfilled, () => initialState)
      .addCase(clearAuth, () => initialState);
  },
});

export const {
  patchPost,
  patchUser,
  showMuteNotice,
  hideMuteNotice,
  markDeleted,
} = slice.actions;

export default slice.reducer;

export function selectPostView(state, post) {
  const o = state.interactions.posts[post.id];
  return {
    isLiked: o?.isLiked ?? !!post.is_liked_by_auth,
    likesCount: o?.likesCount ?? post.likes_count ?? 0,
    isReposted: o?.isReposted ?? !!post.is_reposted_by_auth,
    repostsCount: o?.repostsCount ?? post.reposts_and_quotes_count ?? 0,
    isSaved: o?.isSaved ?? !!post.is_saved_by_auth,
  };
}

export function selectIsFollowed(state, user, fallback) {
  return (
    state.interactions.users[user.id]?.isFollowed ??
    fallback ??
    !!(user.is_followed_by_auth ?? user.is_following)
  );
}

const inflight = new Set();

async function run(key, apply, revert, request) {
  if (inflight.has(key)) return;
  inflight.add(key);
  apply();
  try {
    await request();
  } catch (error) {
    revert();
    toast.error(getApiError(error).message || i18n.t("common.error"));
  } finally {
    inflight.delete(key);
  }
}

export const toggleLike = (post) => (dispatch, getState) => {
  const prev = selectPostView(getState(), post);
  const next = !prev.isLiked;
  return run(
    `like:${post.id}`,
    () =>
      dispatch(
        patchPost({
          id: post.id,
          isLiked: next,
          likesCount: Math.max(prev.likesCount + (next ? 1 : -1), 0),
        }),
      ),
    () =>
      dispatch(
        patchPost({
          id: post.id,
          isLiked: prev.isLiked,
          likesCount: prev.likesCount,
        }),
      ),
    () => postService.setLike(post.id, next),
  );
};

export const toggleRepost = (post) => (dispatch, getState) => {
  const prev = selectPostView(getState(), post);
  const next = !prev.isReposted;
  return run(
    `repost:${post.id}`,
    () =>
      dispatch(
        patchPost({
          id: post.id,
          isReposted: next,
          repostsCount: Math.max(prev.repostsCount + (next ? 1 : -1), 0),
        }),
      ),
    () =>
      dispatch(
        patchPost({
          id: post.id,
          isReposted: prev.isReposted,
          repostsCount: prev.repostsCount,
        }),
      ),
    () => postService.setRepost(post.id, next),
  );
};

export const toggleFollow = (user, fallback) => (dispatch, getState) => {
  const prev = selectIsFollowed(getState(), user, fallback);
  return run(
    `follow:${user.id}`,
    () => dispatch(patchUser({ id: user.id, isFollowed: !prev })),
    () => dispatch(patchUser({ id: user.id, isFollowed: prev })),
    () => userService.setFollow(user.id, !prev),
  );
};

export const bumpRepostsCount = (post) => (dispatch, getState) => {
  const prev = selectPostView(getState(), post);
  dispatch(patchPost({ id: post.id, repostsCount: prev.repostsCount + 1 }));
};

export const toggleSave = (post) => async (dispatch, getState) => {
  const key = `save:${post.id}`;
  if (inflight.has(key)) return;

  const prev = selectPostView(getState(), post).isSaved;
  const next = !prev;

  inflight.add(key);
  dispatch(patchPost({ id: post.id, isSaved: next }));

  try {
    const res = await postService.toggleSave(post.id);
    // Server là nguồn đúng: dùng trạng thái nó trả về
    const serverValue = res?.data?.is_saved;
    const finalValue = typeof serverValue === "boolean" ? serverValue : next;
    if (finalValue !== next)
      dispatch(patchPost({ id: post.id, isSaved: finalValue }));
    toast.success(i18n.t(finalValue ? "post.saved" : "post.unsaved"));
  } catch (error) {
    dispatch(patchPost({ id: post.id, isSaved: prev }));
    toast.error(getApiError(error).message || i18n.t("common.error"));
  } finally {
    inflight.delete(key);
  }
};

export const selectPostContent = (state, post) =>
  state.interactions.posts[post.id]?.content ?? post.content;

export const editPost = (post, content) => async (dispatch) => {
  const res = await postService.updatePost(post.id, { content });
  dispatch(patchPost({ id: post.id, content: res.data?.content ?? content }));
  return res.data;
};

export const selectIsMuted = (state, user) =>
  state.interactions.users[user.id]?.isMuted ?? !!user.is_muted_by_auth;

export const muteUser = (post) => (dispatch) => {
  const userId = post.user.id;
  return run(
    `mute:${userId}`,
    () => {
      dispatch(patchUser({ id: userId, isMuted: true }));
      dispatch(showMuteNotice(post.id));
    },
    () => {
      dispatch(patchUser({ id: userId, isMuted: false }));
      dispatch(hideMuteNotice(post.id));
    },
    () => userService.setMute(userId, false === false),
  );
};

export const unmuteUser = (post) => (dispatch) => {
  const userId = post.user.id;
  return run(
    `mute:${userId}`,
    () => {
      dispatch(patchUser({ id: userId, isMuted: false }));
      dispatch(hideMuteNotice(post.id));
    },
    () => {
      dispatch(patchUser({ id: userId, isMuted: true }));
      dispatch(showMuteNotice(post.id));
    },
    () => userService.setMute(userId, false),
  );
};

export const selectIsRestricted = (state, user) =>
  state.interactions.users[user.id]?.isRestricted ??
  !!user.is_restricted_by_auth;

export const toggleRestrict = (user) => (dispatch, getState) => {
  const prev = selectIsRestricted(getState(), user);
  const next = !prev;
  return run(
    `restrict:${user.id}`,
    () => dispatch(patchUser({ id: user.id, isRestricted: next })),
    () => dispatch(patchUser({ id: user.id, isRestricted: prev })),
    async () => {
      await userService.setRestrict(user.id);
      toast.success(
        i18n.t(next ? "postMenu.restricted" : "postMenu.unrestricted", {
          username: user.username,
        }),
      );
    },
  );
};

export const selectIsDeleted = (state, post) =>
  !!state.interactions.deleted[post.id];

export const deletePost = (post) => async (dispatch) => {
  await postService.deletePost(post.id);
  dispatch(markDeleted(post.id));
};
