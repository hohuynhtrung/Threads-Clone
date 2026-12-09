import httpRequest from "@/utils/httpRequest";

const buildBody = ({ content, media = [], parent_id }) => {
  if (media.length === 0) {
    const body = { content };
    if (parent_id) body.parent_id = parent_id;
    return body;
  }

  const formData = new FormData();
  formData.append("content", content);
  if (parent_id) formData.append("parent_id", parent_id);
  media.forEach((file) => formData.append("media[]", file));
  return formData;
};

const postService = {
  getFeed: async (params, signal) =>
    (await httpRequest.get("/posts/feed", { params, signal })).data,

  createPost: async (payload) =>
    (await httpRequest.post("/posts", buildBody(payload))).data,

  getPost: async (id, signal) =>
    (await httpRequest.get(`/posts/${id}`, { signal })).data,

  getReplies: async (id, params, signal) =>
    (await httpRequest.get(`/posts/${id}/replies`, { params, signal })).data,

  createReply: async (postId, { content, media = [] }) =>
    (
      await httpRequest.post(
        "/posts",
        buildBody({ content, media, parent_id: postId }),
      )
    ).data,

  setLike: async (id) => (await httpRequest.post(`/posts/${id}/like`)).data,

  setRepost: async (id) => (await httpRequest.post(`/posts/${id}/repost`)).data,

  getUserReposts: async (userId, params, signal) =>
    (await httpRequest.get(`/users/${userId}/reposts`, { params, signal }))
      .data,

  quotePost: async (id, { content, media = [] }) =>
    (
      await httpRequest.post(
        `/posts/${id}/quote`,
        buildBody({ content, media }),
      )
    ).data,

  toggleSave: async (id) => (await httpRequest.post(`/posts/${id}/save`)).data,

  updatePost: async (id, { content }) =>
    (await httpRequest.put(`/posts/${id}`, { content })).data,

  deletePost: async (id) =>
    (await httpRequest.post(`/posts/${id}`, { _method: "DELETE" })).data,
};

export default postService;
