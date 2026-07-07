import type {
  Breadcrumb,
  DictionaryListLabels,
  DictionaryTab,
} from "@/features/dictionaries";

export const PRODUCT_CATEGORIES_QUERY_KEY = "product-categories";

export const PRODUCT_CATEGORIES_ROUTE = "/dictionaries/product-categories";

export const NAME_MAX_LENGTH = 60;
export const NAME_MIN_LENGTH = 2;

export const PRODUCT_CATEGORY_BREADCRUMBS: Breadcrumb[] = [
  { label: "Dictionaries", href: "/dictionaries" },
  { label: "Product Categories" },
];

/**
 * Sibling dictionary tabs. Only Product Categories is implemented today; the
 * rest are placeholders the user will build from this blueprint.
 */
export const DICTIONARY_TABS: DictionaryTab[] = [
  { label: "Product Categories", href: PRODUCT_CATEGORIES_ROUTE },
  { label: "Vendor Types", href: "/dictionaries/vendor-types" },
  { label: "Brands", href: "/dictionaries/brands" },
  { label: "Units", href: "/dictionaries/units" },
  { label: "GST", href: "/dictionaries/gst" },
  { label: "Payment Types", href: "/dictionaries/payment-types" },
];

export const PRODUCT_CATEGORY_LABELS: DictionaryListLabels = {
  entityLabel: "product category",
  createLabel: "Add product category",
  createPlaceholder: "e.g. Antibiotics",
  createSubmitLabel: "Add",
  searchPlaceholder: "Search product categories…",
  nameColumnLabel: "Name",
  emptyTitle: "No product categories yet",
  emptyDescription: "Create your first product category using the form above.",
  filteredEmptyTitle: "No matching categories",
  filteredEmptyDescription: "Try a different search term.",
};
