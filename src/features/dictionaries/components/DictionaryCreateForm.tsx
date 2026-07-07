"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

interface DictionaryCreateFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  error?: string | null;
  label: string;
  placeholder?: string;
  submitLabel?: string;
}

/** Compact single-field create row: label, input and aligned submit button. */
export function DictionaryCreateForm({
  value,
  onChange,
  onSubmit,
  isSubmitting,
  error,
  label,
  placeholder,
  submitLabel = "Add",
}: DictionaryCreateFormProps) {
  return (
    <form
      className="p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="dictionary-create-input">{label}</Label>
        <div className="flex items-start gap-2">
          <div className="flex-1">
            <Input
              id="dictionary-create-input"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder={placeholder}
              disabled={isSubmitting}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "dictionary-create-error" : undefined}
            />
            {error ? (
              <p
                id="dictionary-create-error"
                className="mt-1.5 text-xs text-destructive"
              >
                {error}
              </p>
            ) : null}
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner /> : <Plus />}
            {submitLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
