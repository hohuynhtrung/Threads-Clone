import httpRequest from "@/utils/httpRequest";

const searchService = {
  search: async (params, signal) =>
    (await httpRequest.get("/search", { params, signal })).data,
};

export default searchService;
