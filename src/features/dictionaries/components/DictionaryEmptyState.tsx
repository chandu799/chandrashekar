import { Inbox, SearchX } from "lucide-react";

interface DictionaryEmptyStateProps {
  title: string;
  description?: string;
  /** Render the "no search matches" variant instead of "no data yet". */
  isFiltered?: boolean;
}

/** Empty placeholder for both the no-data and no-search-results cases. */
export function DictionaryEmptyState({
  title,
  description,
  isFiltered = false,
}: DictionaryEmptyStateProps) {
  const Icon = isFiltered ? SearchX : Inbox;
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <Icon className="size-6 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
