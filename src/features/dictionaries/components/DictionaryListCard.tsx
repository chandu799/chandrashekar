"use client";

import { SORT_OPTIONS } from "../constants";
import type { DictionaryController } from "../hooks/useDictionaryController";
import type { DictionaryItem, SortValue } from "../types";
import { parseSort, serializeSort } from "../utils";
import { DictionaryCard } from "./DictionaryCard";
import { DictionaryCreateForm } from "./DictionaryCreateForm";
import { DictionaryToolbar } from "./DictionaryToolbar";
import { DictionaryTable } from "./DictionaryTable";
import { DictionarySkeleton } from "./DictionarySkeleton";
import { DictionaryEmptyState } from "./DictionaryEmptyState";
import { DictionaryErrorState } from "./DictionaryErrorState";
import { DictionaryPagination } from "./DictionaryPagination";
import { DictionaryDeleteDialog } from "./DictionaryDeleteDialog";

export interface DictionaryListLabels {
  /** Singular entity label, e.g. "product category". */
  entityLabel: string;
  createLabel: string;
  createPlaceholder?: string;
  createSubmitLabel?: string;
  searchPlaceholder?: string;
  nameColumnLabel?: string;
  emptyTitle: string;
  emptyDescription?: string;
  filteredEmptyTitle: string;
  filteredEmptyDescription?: string;
}

interface DictionaryListCardProps<TItem extends DictionaryItem> {
  controller: DictionaryController<TItem>;
  labels: DictionaryListLabels;
}

/**
 * Assembles a full dictionary CRUD surface (create form, toolbar, table with
 * inline edit, pagination and delete dialog) from a controller and labels.
 * This is the single reusable pattern every dictionary page composes.
 */
export function DictionaryListCard<TItem extends DictionaryItem>({
  controller,
  labels,
}: DictionaryListCardProps<TItem>) {
  const { state, data, isLoading, isError, refetch, create, editing, deletion } =
    controller;

  const hasSearch = state.queryParams.search.length > 0;
  const items = data?.items ?? [];
  const showEmpty = !isLoading && !isError && items.length === 0;

  return (
    <>
      <DictionaryCard>
        <DictionaryCreateForm
          value={create.value}
          onChange={create.setValue}
          onSubmit={create.submit}
          isSubmitting={create.isPending}
          error={create.error}
          label={labels.createLabel}
          placeholder={labels.createPlaceholder}
          submitLabel={labels.createSubmitLabel}
        />

        <DictionaryToolbar
          search={state.searchInput}
          onSearchChange={state.setSearchInput}
          searchPlaceholder={labels.searchPlaceholder}
          sort={serializeSort(state.sort)}
          sortOptions={SORT_OPTIONS}
          onSortChange={(value: SortValue) => state.setSort(parseSort(value))}
        />

        {isLoading ? (
          <DictionarySkeleton
            rows={state.pageSize > 5 ? 5 : state.pageSize}
            nameColumnLabel={labels.nameColumnLabel}
          />
        ) : isError ? (
          <DictionaryErrorState onRetry={refetch} />
        ) : showEmpty ? (
          <DictionaryEmptyState
            isFiltered={hasSearch}
            title={hasSearch ? labels.filteredEmptyTitle : labels.emptyTitle}
            description={
              hasSearch
                ? labels.filteredEmptyDescription
                : labels.emptyDescription
            }
          />
        ) : (
          <DictionaryTable
            items={items}
            startIndex={((data?.page ?? 1) - 1) * state.pageSize}
            nameColumnLabel={labels.nameColumnLabel}
            editingId={editing.editingId}
            editingValue={editing.value}
            editingError={editing.error}
            isSaving={editing.isPending}
            deletingId={deletion.isPending ? deletion.target?.id ?? null : null}
            onEditingValueChange={editing.setValue}
            onStartEdit={editing.start}
            onCancelEdit={editing.cancel}
            onSaveEdit={editing.save}
            onRequestDelete={deletion.request}
          />
        )}

        {data && data.total > 0 ? (
          <DictionaryPagination
            page={data.page}
            pageSize={data.pageSize}
            total={data.total}
            totalPages={data.totalPages}
            onPageChange={state.setPage}
          />
        ) : null}
      </DictionaryCard>

      <DictionaryDeleteDialog
        open={deletion.target !== null}
        itemName={deletion.target?.name}
        entityLabel={labels.entityLabel}
        isDeleting={deletion.isPending}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </>
  );
}
