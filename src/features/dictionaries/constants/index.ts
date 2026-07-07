import type { SelectOption } from "@/components/ui/select";
import type { DictionarySort, SortValue } from "../types";

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

export const DEFAULT_SORT: DictionarySort = {
  field: "createdAt",
  direction: "desc",
};

export const SEARCH_DEBOUNCE_MS = 300;

/** Options rendered by the toolbar sort dropdown. */
export const SORT_OPTIONS: ReadonlyArray<SelectOption<SortValue>> = [
  { label: "Newest first", value: "createdAt:desc" },
  { label: "Oldest first", value: "createdAt:asc" },
  { label: "Name (A–Z)", value: "name:asc" },
  { label: "Name (Z–A)", value: "name:desc" },
];
