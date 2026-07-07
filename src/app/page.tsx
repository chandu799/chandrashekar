import { redirect } from "next/navigation";
import { PRODUCT_CATEGORIES_ROUTE } from "@/features/product-categories/constants";

export default function Home() {
  redirect(PRODUCT_CATEGORIES_ROUTE);
}
