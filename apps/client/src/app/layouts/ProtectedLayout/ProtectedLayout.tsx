import React from "react";

import { Navigate, Outlet } from "react-router";
import { useUser } from "@entities/user";

const ProtectedLayout = (): React.JSX.Element => {

    const role = useUser((state) => state.role);

    if (role === null) {
        return <Navigate to="/" replace />
    }
    
    return (
        <Outlet />
    );
};

export default ProtectedLayout;