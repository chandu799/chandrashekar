import { z } from "zod";
import { NAME_MAX_LENGTH, NAME_MIN_LENGTH } from "../constants";

export const productCategoryNameSchema = z
  .string()
  .trim()
  .min(NAME_MIN_LENGTH, {
    message: `Name must be at least ${NAME_MIN_LENGTH} characters.`,
  })
  .max(NAME_MAX_LENGTH, {
    message: `Name must be at most ${NAME_MAX_LENGTH} characters.`,
  });

/** Returns an error message, or null when the name is valid. */
export function validateProductCategoryName(name: string): string | null {
  const result = productCategoryNameSchema.safeParse(name);
  return result.success ? null : result.error.issues[0].message;
}
