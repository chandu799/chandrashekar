import Link from "next/link";
import { cn } from "@/lib/utils";

export interface DictionaryTab {
  label: string;
  href: string;
}

interface DictionaryTabsProps {
  tabs: DictionaryTab[];
  activeHref: string;
}

/** Horizontal navigation tabs linking to sibling dictionary pages. */
export function DictionaryTabs({ tabs, activeHref }: DictionaryTabsProps) {
  return (
    <nav className="border-b border-border">
      <ul className="-mb-px flex items-center gap-6 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.href === activeHref;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition-colors",
                  isActive
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
