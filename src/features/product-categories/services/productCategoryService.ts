import { applyDictionaryQuery } from "@/features/dictionaries/utils";
import type {
  CreateDictionaryItemInput,
  DictionaryQueryParams,
  DictionaryService,
  PaginatedResult,
  UpdateDictionaryItemInput,
} from "@/features/dictionaries/types";
import type { ProductCategory } from "../types";

const LATENCY_MS = 350;

const SEED_NAMES = [
  "Antibiotics",
  "Analgesics",
  "Antacids",
  "Antihistamines",
  "Cardiac Care",
  "Dermatology",
  "Diabetes Care",
  "Eye Care",
  "Gastrointestinal",
  "Nutrition & Supplements",
  "Orthopaedics",
  "Pediatrics",
  "Respiratory",
  "Surgical Supplies",
];

function seed(): ProductCategory[] {
  const now = Date.now();
  return SEED_NAMES.map((name, index) => ({
    id: crypto.randomUUID(),
    name,
    // Spread creation dates so sorting by date is meaningful.
    createdAt: new Date(now - index * 86_400_000).toISOString(),
  }));
}

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

/**
 * In-memory mock implementation of {@link DictionaryService}. Swap this for a
 * real HTTP client without touching the UI — the contract is identical.
 */
class ProductCategoryMockService implements DictionaryService<ProductCategory> {
  private items: ProductCategory[] = seed();

  private assertUniqueName(name: string, ignoreId?: string): void {
    const exists = this.items.some(
      (item) =>
        item.id !== ignoreId &&
        item.name.toLowerCase() === name.toLowerCase(),
    );
    if (exists) {
      throw new Error(`"${name}" already exists.`);
    }
  }

  async list(
    params: DictionaryQueryParams,
  ): Promise<PaginatedResult<ProductCategory>> {
    return delay(applyDictionaryQuery(this.items, params));
  }

  async create(input: CreateDictionaryItemInput): Promise<ProductCategory> {
    const name = input.name.trim();
    this.assertUniqueName(name);
    const created: ProductCategory = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
    };
    this.items = [created, ...this.items];
    return delay(created);
  }

  async update(input: UpdateDictionaryItemInput): Promise<ProductCategory> {
    const name = input.name.trim();
    this.assertUniqueName(name, input.id);
    let updated: ProductCategory | undefined;
    this.items = this.items.map((item) => {
      if (item.id !== input.id) return item;
      updated = { ...item, name };
      return updated;
    });
    if (!updated) {
      throw new Error("Product category not found.");
    }
    return delay(updated);
  }

  async remove(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
    await delay(undefined);
  }
}

/** Singleton so state persists across renders during a session. */
export const productCategoryService = new ProductCategoryMockService();
