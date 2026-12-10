import MealWeekPrototype from "./meal-week-prototype";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { createSupabasePageClient } from "../../lib/supabase/server";

export const metadata = {
  title: "Mi semana | Kulinaria",
  description: "Prototipo móvil para revisar y elegir el menú semanal de Kulinaria.",
};

export default function MealWeekPage() {
  return (
    <Suspense fallback={<main aria-busy="true">Validando tu sesión...</main>}>
      <AuthenticatedMealWeek />
    </Suspense>
  );
}

async function AuthenticatedMealWeek() {
  const supabase = await createSupabasePageClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error && error.name !== "AuthSessionMissingError") {
    throw error;
  }

  if (!data?.claims) {
    redirect("/login?next=%2Fmi-semana");
  }

  const email =
    typeof data.claims.email === "string" ? data.claims.email : "";

  return <MealWeekPrototype email={email} />;
}
