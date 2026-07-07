"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
  SEARCH_DEBOUNCE_MS,
} from "../constants";
import type { DictionaryQueryParams, DictionarySort } from "../types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface DictionaryStateOptions {
  pageSize?: number;
  initialSort?: DictionarySort;
}

export interface DictionaryState {
  /** Raw controlled value bound to the search input. */
  searchInput: string;
  setSearchInput: (value: string) => void;
  sort: DictionarySort;
  setSort: (sort: DictionarySort) => void;
  page: number;
  setPage: (page: number) => void;
  pageSize: number;
  /** Debounced, normalized params to feed the data layer. */
  queryParams: DictionaryQueryParams;
}

/**
 * Owns the query UI state (search / sort / pagination) for any dictionary
 * list. Pure UI concern — no data fetching, no feature knowledge.
 */
export function useDictionaryState(
  options: DictionaryStateOptions = {},
): DictionaryState {
  const pageSize = options.pageSize ?? DEFAULT_PAGE_SIZE;

  const [searchInput, setSearchInput] = useState("");
  const [sort, setSort] = useState<DictionarySort>(
    options.initialSort ?? DEFAULT_SORT,
  );
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(searchInput, SEARCH_DEBOUNCE_MS);

  // Any change to the result set should return the user to the first page.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sort.field, sort.direction]);

  const queryParams = useMemo<DictionaryQueryParams>(
    () => ({
      search: debouncedSearch.trim(),
      sort,
      page,
      pageSize,
    }),
    [debouncedSearch, sort, page, pageSize],
  );

  return {
    searchInput,
    setSearchInput,
    sort,
    setSort,
    page,
    setPage,
    pageSize,
    queryParams,
  };
}
