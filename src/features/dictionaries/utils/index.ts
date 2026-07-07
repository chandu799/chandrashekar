import type {
  DictionaryItem,
  DictionaryQueryParams,
  DictionarySort,
  PaginatedResult,
  SortValue,
} from "../types";

export function serializeSort(sort: DictionarySort): SortValue {
  return `${sort.field}:${sort.direction}`;
}

export function parseSort(value: SortValue): DictionarySort {
  const [field, direction] = value.split(":") as [
    DictionarySort["field"],
    DictionarySort["direction"],
  ];
  return { field, direction };
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function compareItems<TItem extends DictionaryItem>(
  a: TItem,
  b: TItem,
  sort: DictionarySort,
): number {
  const direction = sort.direction === "asc" ? 1 : -1;
  if (sort.field === "name") {
    return a.name.localeCompare(b.name) * direction;
  }
  return (
    (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) *
    direction
  );
}

/**
 * Apply search + sort + pagination to an in-memory collection. Used by mock
 * services so the shared UI behaves exactly as it would against a real API.
 */
export function applyDictionaryQuery<TItem extends DictionaryItem>(
  source: ReadonlyArray<TItem>,
  params: DictionaryQueryParams,
): PaginatedResult<TItem> {
  const search = params.search.trim().toLowerCase();

  const filtered = search
    ? source.filter((item) => item.name.toLowerCase().includes(search))
    : [...source];

  filtered.sort((a, b) => compareItems(a, b, params.sort));

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const page = Math.min(Math.max(1, params.page), totalPages);
  const start = (page - 1) * params.pageSize;
  const items = filtered.slice(start, start + params.pageSize);

  return { items, total, page, pageSize: params.pageSize, totalPages };
}
