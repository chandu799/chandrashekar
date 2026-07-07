"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import type { SortValue } from "../types";

interface DictionaryToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  sort: SortValue;
  sortOptions: ReadonlyArray<SelectOption<SortValue>>;
  onSortChange: (value: SortValue) => void;
}

/** Toolbar: search on the left, sort dropdown on the right. */
export function DictionaryToolbar({
  search,
  onSearchChange,
  searchPlaceholder = "Search…",
  sort,
  sortOptions,
  onSortChange,
}: DictionaryToolbarProps) {
  return (
    <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="pl-9"
          aria-label="Search"
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden text-sm text-muted-foreground sm:inline">
          Sort by
        </span>
        <Select
          value={sort}
          options={sortOptions}
          onValueChange={onSortChange}
          aria-label="Sort by"
          className="w-full sm:w-44"
        />
      </div>
    </div>
  );
}
