import { BodyAlertas } from "../../components/alertas/BodyAlertas";
import { ProtectedRoute } from "../../components/common/ProtectedRoute";
import { roles } from "../../utils/roleUtils";

export const AlertasView = () => (
  <ProtectedRoute allowedRoles={[roles.SUPER_ADMIN, roles.ADMIN]}>
    <BodyAlertas />
  </ProtectedRoute>
);
