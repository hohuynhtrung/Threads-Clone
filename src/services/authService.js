import httpRequest from "@/utils/httpRequest";

const authService = {
  register: async (payload) =>
    (await httpRequest.post("/auth/register", payload)).data,

  login: async (payload) =>
    (await httpRequest.post("/auth/login", payload)).data,

  logout: async () => (await httpRequest.post("/auth/logout")).data,

  getCurrentUser: async () => (await httpRequest.get("/auth/user")).data,

  forgotPassword: async (payload) =>
    (await httpRequest.post("/auth/forgot-password", payload)).data,

  resetPassword: async (payload) =>
    (await httpRequest.post("/auth/reset-password", payload)).data,
};

export default authService;
