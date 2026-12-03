import React from "react";

import { useReports } from "@entities/reports/model/useReports";

import ReportsStats from "@widgets/ReportsStats";
import ActiveContracts from "@widgets/ActiveContracts";

const ReportsPage = (): React.JSX.Element => {

    const { reports, isLoading, error } = useReports();
    
    if (error) {
        return <div className="flex justify-center font-bold text-(--color-danger)">{error}</div>
    }

    if (isLoading || !reports) {
        return <div className="flex justify-center">Загрузка...</div>
    }

    return (
        <>
            <h1 className="h1 mb-5">Отчёты</h1>

            <ReportsStats 
                stats={reports.statistics}
            />

            <ActiveContracts 
                activeContracts={reports.activeContracts}
            />
        </>
    );
};

export default ReportsPage;