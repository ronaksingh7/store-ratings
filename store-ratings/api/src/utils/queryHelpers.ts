export function parsePagination(query: any) {
  const page = Math.max(1, parseInt(query.page as string) || 1);
  const limit = Math.min(50, parseInt(query.limit as string) || 10); // max 50 per page
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

export function parseSorting(query: any, allowedFields: string[], defaultField = "createdAt") {
  let sortBy = String(query.sortBy || defaultField);
  let order: "asc" | "desc" = query.order === "asc" ? "asc" : "desc";

  if (!allowedFields.includes(sortBy)) {
    sortBy = defaultField;
  }

  return { sortBy, order };
}
