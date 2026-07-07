import type { ReactNode } from "react";
import { DictionaryHeader, type Breadcrumb } from "./DictionaryHeader";
import { DictionaryTabs, type DictionaryTab } from "./DictionaryTabs";

interface DictionaryLayoutProps {
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  tabs?: DictionaryTab[];
  activeHref?: string;
  children: ReactNode;
}

/**
 * Page composition for a dictionary screen: constrained width, header,
 * optional tabs and the page body (typically a single {@link DictionaryCard}).
 */
export function DictionaryLayout({
  title,
  description,
  breadcrumbs,
  tabs,
  activeHref,
  children,
}: DictionaryLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <DictionaryHeader
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
      />
      {tabs && tabs.length > 0 ? (
        <DictionaryTabs tabs={tabs} activeHref={activeHref ?? ""} />
      ) : null}
      {children}
    </div>
  );
}
