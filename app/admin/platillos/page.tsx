import { Suspense } from "react";
import { requireAdmin } from "../../../lib/auth/session";
import { getAdminDishes } from "../../../lib/catalog/queries";
import DishesManager from "./dishes-manager";

export default function AdminDishesPage() {
  return (
    <Suspense fallback={<p>Cargando platillos...</p>}>
      <AdminDishesContent />
    </Suspense>
  );
}

async function AdminDishesContent() {
  await requireAdmin();
  const dishes = await getAdminDishes();
  return <DishesManager dishes={dishes} />;
}
