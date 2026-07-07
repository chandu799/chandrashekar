import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DictionaryCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Single surface that stacks its sections (create form, toolbar, table,
 * pagination) separated by dividers. Each child owns its own padding.
 */
export function DictionaryCard({ children, className }: DictionaryCardProps) {
  return (
    <Card className={cn("divide-y divide-border overflow-hidden", className)}>
      {children}
    </Card>
  );
}
