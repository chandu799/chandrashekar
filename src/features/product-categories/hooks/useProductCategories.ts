"use client";

import {
  useDictionaryController,
  type DictionaryController,
} from "@/features/dictionaries";
import { PRODUCT_CATEGORIES_QUERY_KEY } from "../constants";
import { productCategoryService } from "../services/productCategoryService";
import type { ProductCategory } from "../types";
import { validateProductCategoryName } from "../utils/validation";

/**
 * Feature hook: injects the Product Category service, query key and validation
 * into the generic dictionary controller. This is the only wiring a concrete
 * dictionary needs to provide.
 */
export function useProductCategories(): DictionaryController<ProductCategory> {
  return useDictionaryController<ProductCategory>({
    queryKey: PRODUCT_CATEGORIES_QUERY_KEY,
    service: productCategoryService,
    validateName: validateProductCategoryName,
  });
}
