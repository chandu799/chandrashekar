"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { DictionaryItem } from "../types";
import { formatDate } from "../utils";
import { DictionaryActions } from "./DictionaryActions";

interface DictionaryTableProps<TItem extends DictionaryItem> {
  items: TItem[];
  /** Zero-based index of the first row, for the running "#" column. */
  startIndex: number;
  nameColumnLabel?: string;
  editingId: string | null;
  editingValue: string;
  editingError: string | null;
  isSaving: boolean;
  deletingId: string | null;
  onEditingValueChange: (value: string) => void;
  onStartEdit: (item: TItem) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onRequestDelete: (item: TItem) => void;
}

/** Presentational dictionary table with inline name editing. */
export function DictionaryTable<TItem extends DictionaryItem>({
  items,
  startIndex,
  nameColumnLabel = "Name",
  editingId,
  editingValue,
  editingError,
  isSaving,
  deletingId,
  onEditingValueChange,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onRequestDelete,
}: DictionaryTableProps<TItem>) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-16">#</TableHead>
          <TableHead>{nameColumnLabel}</TableHead>
          <TableHead className="w-40">Created At</TableHead>
          <TableHead className="w-28 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item, index) => {
          const isEditing = editingId === item.id;
          return (
            <TableRow
              key={item.id}
              data-state={isEditing ? "editing" : undefined}
            >
              <TableCell className="tabular-nums text-muted-foreground">
                {startIndex + index + 1}
              </TableCell>
              <TableCell className="font-medium text-foreground">
                {isEditing ? (
                  <div className="max-w-sm">
                    <Input
                      autoFocus
                      value={editingValue}
                      disabled={isSaving}
                      aria-invalid={Boolean(editingError)}
                      aria-label={`Edit ${item.name}`}
                      onChange={(event) =>
                        onEditingValueChange(event.target.value)
                      }
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          onSaveEdit();
                        } else if (event.key === "Escape") {
                          event.preventDefault();
                          onCancelEdit();
                        }
                      }}
                      className="h-8"
                    />
                    {editingError ? (
                      <p className="mt-1 text-xs text-destructive">
                        {editingError}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  item.name
                )}
              </TableCell>
              <TableCell
                className={cn(
                  "whitespace-nowrap text-muted-foreground",
                  isEditing && "opacity-50",
                )}
              >
                {formatDate(item.createdAt)}
              </TableCell>
              <TableCell>
                <DictionaryActions
                  isEditing={isEditing}
                  isSaving={isSaving}
                  isDeleting={deletingId === item.id}
                  onEdit={() => onStartEdit(item)}
                  onDelete={() => onRequestDelete(item)}
                  onSave={onSaveEdit}
                  onCancel={onCancelEdit}
                />
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
