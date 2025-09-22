export function getErrorMessage(error) {
  if (!error) return "Unknown error";

  return (
    error?.error ||
    (typeof error === "string" ? error : null) ||
    error?.data?.message ||
    error?.data ||
    JSON.stringify(error)
  );
}