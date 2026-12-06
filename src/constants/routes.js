export const ROUTES = {
  HOME: "/",
  SEARCH: "/search",
  ACTIVITY: "/activity",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  profile: (username) => `/@${username}`,
  postDetail: (username, postId) => `/@${username}/post/${postId}`,
};
