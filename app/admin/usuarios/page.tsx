import { Suspense } from "react";
import { requireSuperAdmin } from "../../../lib/auth/session";
import { getAdminUsers } from "../../../lib/catalog/queries";
import UsersManager from "./users-manager";

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<p>Cargando usuarios...</p>}>
      <AdminUsersContent />
    </Suspense>
  );
}

async function AdminUsersContent() {
  const currentUser = await requireSuperAdmin();
  const users = await getAdminUsers();
  return <UsersManager currentUserId={currentUser.id} users={users} />;
}
