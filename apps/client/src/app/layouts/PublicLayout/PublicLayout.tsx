import React from "react";

import { Navigate, Outlet } from "react-router";
import { useUser } from "@entities/user";

const PublicLayout = (): React.JSX.Element => {

    const role = useUser((state) => state.role);
    const isInitialized = useUser((state) => state.isInitialized);

    if (!isInitialized) {
        return <div>Загрузка</div>
    }    

    if (role !== null) {
        return <Navigate to="/main" replace />
    }

    return (
        <Outlet />
    );
};

export default PublicLayout;