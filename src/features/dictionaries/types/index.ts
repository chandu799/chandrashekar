/**
 * Generic domain types shared by every Dictionary module (Product Categories,
 * Vendor Types, Brands, Units, …). Nothing here knows about a concrete
 * dictionary; feature modules extend {@link DictionaryItem} as needed.
 */

export interface DictionaryItem {
  id: string;
  name: string;
  /** ISO 8601 timestamp. */
  createdAt: string;
}

export type SortField = "name" | "createdAt";
export type SortDirection = "asc" | "desc";

export interface DictionarySort {
  field: SortField;
  direction: SortDirection;
}

/** Serialized `field:direction`, convenient for the sort dropdown. */
export type SortValue = `${SortField}:${SortDirection}`;

export interface DictionaryQueryParams {
  search: string;
  sort: DictionarySort;
  page: number;
  pageSize: number;
}

export interface PaginatedResult<TItem> {
  items: TItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CreateDictionaryItemInput {
  name: string;
}

export interface UpdateDictionaryItemInput {
  id: string;
  name: string;
}

/**
 * CRUD contract a feature service must satisfy to plug into the shared
 * Dictionary UI. Implementations may hit a REST API, GraphQL, or a mock.
 */
export interface DictionaryService<TItem extends DictionaryItem> {
  list(params: DictionaryQueryParams): Promise<PaginatedResult<TItem>>;
  create(input: CreateDictionaryItemInput): Promise<TItem>;
  update(input: UpdateDictionaryItemInput): Promise<TItem>;
  remove(id: string): Promise<void>;
}
