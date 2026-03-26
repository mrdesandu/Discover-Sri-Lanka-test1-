import { ProtectedRoute } from "./ProtectedRoute";
import { AdminPanel } from "./AdminPanel";

export function ProtectedAdminPanel() {
  return (
    <ProtectedRoute>
      <AdminPanel />
    </ProtectedRoute>
  );
}
