import { ROUTES } from "@/constants/routes";

export const getPostUrl = (post) =>
  `${window.location.origin}${ROUTES.postDetail(post.user.username, post.id)}`;

export const getEmbedUrl = (post) =>
  `${window.location.origin}${ROUTES.embed(post.user.username, post.id)}`;

export const getEmbedCode = (post) =>
  `<iframe src="${getEmbedUrl(post)}" width="550" height="480" frameborder="0" scrolling="no" allowtransparency="true" title="Threads post by ${post.user.username}"></iframe>`;
