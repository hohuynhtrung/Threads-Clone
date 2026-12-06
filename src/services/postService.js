import httpRequest from "@/utils/httpRequest";

// media: mảng File. Không có file -> JSON, có file -> multipart/form-data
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
  getFeed: async (params) =>
    (await httpRequest.get("/posts/feed", { params })).data,

  createPost: async (payload) =>
    (await httpRequest.post("/posts", buildBody(payload))).data,

  getPost: async (id, signal) =>
    (await httpRequest.get(`/posts/${id}`, { signal })).data,

  getReplies: async (id, params, signal) =>
    (await httpRequest.get(`/posts/${id}/replies`, { params, signal })).data,

  // GIẢ ĐỊNH: reply là bài viết có parent_id. Nếu API khác, chỉ cần sửa hàm này
  createReply: async (postId, { content, media = [] }) =>
    (
      await httpRequest.post(
        "/posts",
        buildBody({ content, media, parent_id: postId }),
      )
    ).data,
};

export default postService;
