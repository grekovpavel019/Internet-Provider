import React from "react";

import { Navigate, Outlet } from "react-router";
import { useUser } from "@entities/user";

const ProtectedLayout = (): React.JSX.Element => {

    const role = useUser((state) => state.role);
    const isInitialized = useUser((state) => state.isInitialized);  
    const error = useUser((state) => state.error);

    // if (!isInitialized) {
    //     return <div>Загрузка</div>
    // }

    // if (role === null && error !== null) {
    //     return <div>{error}</div>
    // }

    // if (role === null) {
    //     return <Navigate to="/" replace />
    // }
    
    return (
        <Outlet />
    );
};

export default ProtectedLayout;