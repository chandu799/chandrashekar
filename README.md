# Dictionaries

A feature-based reference implementation of the **Product Categories** dictionary
module (Next.js App Router + TypeScript + Tailwind). It is the blueprint every
other dictionary (Vendor Types, Brands, Units, GST, Payment Types) should follow.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000  → redirects to /dictionaries/product-categories
npm run lint
npm run build
```

## Architecture

```
src/
  app/
    layout.tsx                     # Root layout + React Query provider
    providers.tsx
    page.tsx                       # Redirects to the product categories page
    dictionaries/
      product-categories/page.tsx  # Route → renders the feature view
  components/ui/                    # Generic design-system primitives
    button, input, label, card, table, dialog, select, skeleton, spinner
  features/
    dictionaries/                  # GENERIC, reusable dictionary layer
      components/                  # DictionaryLayout, DictionaryListCard, table, toolbar, …
      hooks/                       # useDictionaryController, useDictionaryState, useDebouncedValue
      types/                       # DictionaryItem, DictionaryService<T>, PaginatedResult<T>, …
      utils/                       # applyDictionaryQuery, sort/date helpers
      constants/                   # sort options, page size, debounce
    product-categories/            # FEATURE, product-category specifics only
      components/ProductCategoriesView.tsx
      hooks/useProductCategories.ts
      services/productCategoryService.ts   # mock in-memory API (swap for HTTP)
      types/, constants/, utils/
```

### Rules

- `features/dictionaries/*` is **generic**: it never imports anything from a
  concrete dictionary. Components receive props only.
- A concrete dictionary provides a `DictionaryService<T>`, a query key and name
  validation — everything else (create, inline edit, delete, search, sort,
  pagination, loading/empty/error states) comes from the shared layer.

## Adding a new dictionary

1. Create `features/<name>/types` (`export type X = DictionaryItem`).
2. Implement `features/<name>/services/<name>Service.ts` satisfying
   `DictionaryService<X>` (or reuse a shared HTTP client).
3. Add validation + constants (labels, query key, route).
4. Add `useX()` wrapping `useDictionaryController`.
5. Add a view composing `DictionaryLayout` + `DictionaryListCard`.
6. Add the route under `app/dictionaries/<name>/page.tsx`.
