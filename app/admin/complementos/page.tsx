import { Suspense } from "react";
import { requireAdmin } from "../../../lib/auth/session";
import { getAdminComplements } from "../../../lib/catalog/queries";
import ComplementsManager from "./complements-manager";

export default function AdminComplementsPage() {
  return (
    <Suspense fallback={<p>Cargando complementos...</p>}>
      <AdminComplementsContent />
    </Suspense>
  );
}

async function AdminComplementsContent() {
  await requireAdmin();
  const complements = await getAdminComplements();
  return <ComplementsManager complements={complements} />;
}
