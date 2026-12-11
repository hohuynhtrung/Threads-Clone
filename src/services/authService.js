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

  updateProfile: async ({
    name,
    username,
    bio,
    is_private,
    avatar,
    removeAvatar,
  }) => {
    if (!avatar && !removeAvatar) {
      return (
        await httpRequest.put("/auth/profile", {
          name,
          username,
          bio,
          is_private,
        })
      ).data;
    }

    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("name", name);
    formData.append("username", username);
    formData.append("bio", bio ?? "");
    formData.append("is_private", is_private ? "1" : "0");
    if (avatar) formData.append("avatar", avatar);
    if (removeAvatar) formData.append("remove_avatar", "1");
    return (await httpRequest.post("/auth/profile", formData)).data;
  },

  getColumns: async () => (await httpRequest.get("/auth/columns")).data,

  saveColumns: async (columns) =>
    (await httpRequest.post("/auth/columns", { _method: "PUT", columns })).data,

  deleteAccount: async () =>
    (await httpRequest.post("/auth/account", { _method: "DELETE" })).data,
};

export default authService;
