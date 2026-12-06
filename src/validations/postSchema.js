import { z } from "zod";

export const POST_MAX_LENGTH = 500;

// Nội dung có thể trống nếu có ảnh/video, phần đó kiểm tra ở component
export const createPostSchema = z.object({
  content: z.string().max(POST_MAX_LENGTH, "validation.postMax"),
});
