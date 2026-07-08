import { ZodSchema } from "zod";

export function parseQuery<T>(
  searchParams: URLSearchParams,
  schema: ZodSchema<T>
): T {
  const query = Object.fromEntries(searchParams.entries());

  return schema.parse(query);
}