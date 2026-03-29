import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ Not logged in
  if (!token) {
    return <Navigate to="/" />;
  }

  // ❌ Role mismatch
  if (role && user?.role !== role) {
    return <Navigate to="/" />;
  }

  // ✅ Allowed
  return children;
}

export default ProtectedRoute;