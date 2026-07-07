"use client";

import { Check, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface DictionaryActionsProps {
  isEditing: boolean;
  isSaving: boolean;
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onSave: () => void;
  onCancel: () => void;
}

/** Row action buttons — Edit/Delete when idle, Save/Cancel while editing. */
export function DictionaryActions({
  isEditing,
  isSaving,
  isDeleting,
  onEdit,
  onDelete,
  onSave,
  onCancel,
}: DictionaryActionsProps) {
  if (isEditing) {
    return (
      <div className="flex items-center justify-end gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onSave}
          disabled={isSaving}
          aria-label="Save"
          className="text-success hover:text-success"
        >
          {isSaving ? <Spinner /> : <Check />}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onCancel}
          disabled={isSaving}
          aria-label="Cancel"
        >
          <X />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onEdit}
        aria-label="Edit"
      >
        <Pencil />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onDelete}
        disabled={isDeleting}
        aria-label="Delete"
        className="text-destructive hover:text-destructive"
      >
        {isDeleting ? <Spinner /> : <Trash2 />}
      </Button>
    </div>
  );
}
