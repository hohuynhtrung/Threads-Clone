import httpRequest from "@/utils/httpRequest";

const userService = {
  getSuggestions: async (params, signal) =>
    (await httpRequest.get("/users/suggestions", { params, signal })).data,

  getFollowers: async (userId, params, signal) =>
    (await httpRequest.get(`/users/${userId}/followers`, { params, signal }))
      .data,

  getFollowings: async (userId, params, signal) =>
    (await httpRequest.get(`/users/${userId}/followings`, { params, signal }))
      .data,

  setFollow: async (id, active) =>
    (
      await (active
        ? httpRequest.post(`/users/${id}/follow`)
        : httpRequest.delete(`/users/${id}/follow`))
    ).data,

  setMute: async (id, active) =>
    (
      await httpRequest.post(
        `/users/${id}/mute`,
        active ? undefined : { _method: "DELETE" },
      )
    ).data,

  setRestrict: async (id) =>
    (await httpRequest.post(`/users/${id}/restrict`)).data,
};

export default userService;
