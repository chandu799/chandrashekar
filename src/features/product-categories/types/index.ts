import type { DictionaryItem } from "@/features/dictionaries";

/**
 * A Product Category dictionary entry. Currently identical to the generic
 * {@link DictionaryItem}; declared separately so feature-specific fields can
 * be added later without touching the shared layer.
 */
export type ProductCategory = DictionaryItem;
