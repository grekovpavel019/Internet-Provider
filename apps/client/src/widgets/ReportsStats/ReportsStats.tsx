import React from "react";
import type { Statistics } from "@packages/contracts";

import Card from "@shared/components/Card";

type ReportStatsProps = {
    stats: Statistics;
}

const ReportsStats = ({ stats }: ReportStatsProps): React.JSX.Element => {
    
    const {
        clients_count,
        payments_count,
        open_requests_count,
        active_contracts_count,
        total_payments,
        monthly_payments
    } = stats;
    
    return (
        <section className="widget-stats">
            <Card label="Всего поступило платежей">
                {total_payments} ₽
            </Card>

            <Card label="Платежи за текущий месяц">
                13 000,00 ₽
            </Card>

            <Card label="Активных договоров">
                30
            </Card>

            <Card label="Нерешённых обращений">
                8
            </Card>
        </section>
    );
};

export default ReportsStats;