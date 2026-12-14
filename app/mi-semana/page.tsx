import { Suspense } from "react";
import { isAdminRole, requireAuth } from "../../lib/auth/session";
import { getActiveCatalogForMealWeek } from "../../lib/catalog/queries";
import MealWeekPrototype from "./meal-week-prototype";

export const metadata = {
  title: "Mi semana | Kulinaria",
  description: "Revisa y personaliza tu menú semanal de Kulinaria.",
};

export default function MealWeekPage() {
  return (
    <Suspense fallback={<main aria-busy="true">Validando tu sesión...</main>}>
      <AuthenticatedMealWeek />
    </Suspense>
  );
}

async function AuthenticatedMealWeek() {
  const user = await requireAuth("/mi-semana");
  const catalog = await getActiveCatalogForMealWeek();

  return (
    <MealWeekPrototype
      complements={catalog.complements}
      dishes={catalog.dishes}
      email={user.email}
      isAdmin={isAdminRole(user.role)}
      kfwCategories={catalog.kfwCategories}
    />
  );
}
