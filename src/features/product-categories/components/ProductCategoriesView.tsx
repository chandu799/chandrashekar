"use client";

import {
  DictionaryLayout,
  DictionaryListCard,
} from "@/features/dictionaries";
import {
  DICTIONARY_TABS,
  PRODUCT_CATEGORIES_ROUTE,
  PRODUCT_CATEGORY_BREADCRUMBS,
  PRODUCT_CATEGORY_LABELS,
} from "../constants";
import { useProductCategories } from "../hooks/useProductCategories";

/** Product Categories screen — composes the shared dictionary UI. */
export function ProductCategoriesView() {
  const controller = useProductCategories();

  return (
    <DictionaryLayout
      title="Product Categories"
      description="Manage the product categories used across your catalog."
      breadcrumbs={PRODUCT_CATEGORY_BREADCRUMBS}
      tabs={DICTIONARY_TABS}
      activeHref={PRODUCT_CATEGORIES_ROUTE}
    >
      <DictionaryListCard
        controller={controller}
        labels={PRODUCT_CATEGORY_LABELS}
      />
    </DictionaryLayout>
  );
}
