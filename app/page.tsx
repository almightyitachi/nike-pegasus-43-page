import { connection } from "next/server";
import { isNewRelease, loadSizes } from "@/lib/stock";
import ProductPage from "./ProductPage";

export default async function Page() {
  await connection(); // read the data file on every request
  const sizes = await loadSizes();
  return <ProductPage sizes={sizes} isNew={isNewRelease(sizes[0].launch_date)} />;
}
