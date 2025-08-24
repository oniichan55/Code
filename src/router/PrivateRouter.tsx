import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";

import { useAuth } from "@/provider/AuthProvider";

interface PrivateRouteProps {
  allowedRoles: string[];
}

const PrivateRoute = ({ allowedRoles }: PrivateRouteProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !allowedRoles.includes(user.role as string)) {
      navigate("/auth/dashboard");
    }
  }, [user, allowedRoles]);

  return <Outlet />;
};

export default PrivateRoute;
