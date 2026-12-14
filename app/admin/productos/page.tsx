import { Suspense } from "react";
import { requireAdmin } from "../../../lib/auth/session";
import { getAdminProductCatalog } from "../../../lib/catalog/queries";
import ProductsManager from "./products-manager";

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<p>Cargando productos KFW...</p>}>
      <AdminProductsContent />
    </Suspense>
  );
}

async function AdminProductsContent() {
  await requireAdmin();
  const categories = await getAdminProductCatalog();
  return <ProductsManager categories={categories} />;
}
