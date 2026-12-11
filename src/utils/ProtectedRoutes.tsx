import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import Loading from "../components/Loading";
import { useAppDispatch, useAppSelector } from "../hooks/storeHooks";
import { fetchCurrentUser, selectAuthStatus } from "../store/slices/authSlice";

// ProtectedRoute.tsx
const ProtectedRoutes = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const location = useLocation();

  useEffect(() => {
    if (status === "unknown") dispatch(fetchCurrentUser());
  }, [status, dispatch]);

  if (status === "unknown")
    return <Loading fullPage label="Checking your session..." />;
  if (status === "unauthenticated") {
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  return <Outlet />;
};

export default ProtectedRoutes;
