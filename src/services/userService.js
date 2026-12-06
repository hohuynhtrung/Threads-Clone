import httpRequest from "@/utils/httpRequest";

const userService = {
  getSuggestions: async (params, signal) =>
    (await httpRequest.get("/users/suggestions", { params, signal })).data,
};

export default userService;
