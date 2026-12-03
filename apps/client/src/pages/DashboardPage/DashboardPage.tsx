import React from "react";

import DashboardStats from "@widgets/DashboardStats";
import RecentPayments from "@widgets/RecentPayments";

import { useDashboard } from "@entities/dashboard/model/useDashboard";

const DashboardPage = (): React.JSX.Element => {

    const { dashboard, isLoading, error } = useDashboard();

    if (error) {
        return <div className="flex justify-center font-bold text-(--color-danger)">{error}</div>
    }

    if (isLoading || !dashboard) {
        return <div className="flex justify-center">Загрузка...</div>
    }

    return (
        <>
            <h1 className="h1 mb-5">Панель управления</h1>

            <DashboardStats
                stats={dashboard.statistics}
            />

            <RecentPayments 
                recentPayments={dashboard.recentPayments}
            />
        </>
    );
};

export default DashboardPage;