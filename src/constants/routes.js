export const ROUTES = {
  HOME: "/",
  SEARCH: "/search",
  ACTIVITY: "/activity",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  INSIGHTS: "/insights",
  LIKED: "/liked",
  SAVED: "/saved",
  profile: (username) => `/@${username}`,
  postDetail: (username, postId) => `/@${username}/post/${postId}`,
};
