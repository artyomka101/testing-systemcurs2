import { Navigate, Outlet } from "react-router";
import type { Role } from "../types";
import { useAuth } from "../context/AuthContext";


type ProtectedRouteProps = {
    allowedRole: Role;
};

export function ProtectedRoute({allowedRole}: ProtectedRouteProps) {
    const {role} = useAuth();
    if(!role){
        return <Navigate to="/login" replace />;
    }

    if(role!== allowedRole) {
        return (<Navigate to={role === "admin"? "/admin" : "/student/tests"} replace />);
    }

    return <Outlet/>;
}