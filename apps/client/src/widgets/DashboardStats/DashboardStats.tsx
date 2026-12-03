import React from "react";

import Card from "@shared/components/Card";
import type { Statistics } from "@packages/contracts";

type DashboardStatsProps = {
    stats: Statistics;
}

const DashboardStats = ({ stats }: DashboardStatsProps): React.JSX.Element => {
    
    const {
        clients_count,
        payments_count,
        open_requests_count,
        active_contracts_count,
        total_payments,
    } = stats;
    
    return (
        <section className="widget-stats">
            <Card
                label="Клиентов"
                hint="Всего в базе"
            >
                {clients_count}
            </Card>

            <Card
                label="Активных договоров"
                hint="Текущие подключения"
            >
                {active_contracts_count}
            </Card>

            <Card
                label="Платежей"
                hint={`Сумма: ${total_payments} ₽`}
            >
                {payments_count}
            </Card>

            <Card
                label="Открытых обращений"
                hint="Ожидают обработки"
            >
                {open_requests_count}
            </Card>
        </section>
    );
};

export default DashboardStats;