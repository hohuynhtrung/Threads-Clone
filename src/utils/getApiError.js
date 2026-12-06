export default function getApiError(error) {
  const data = error.response?.data;
  return {
    status: error.response?.status ?? null,
    message: data?.message || error.message,
    errors: data?.errors || null,
  };
}
