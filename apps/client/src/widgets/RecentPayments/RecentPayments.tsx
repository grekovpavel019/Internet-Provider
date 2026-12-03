import SimpleList from "@shared/components/SimpleList";

import type { RecentPayment as RecentPaymentType } from "@packages/contracts";

type RecentPaymentsProps = {
    recentPayments: RecentPaymentType[];
}

const RecentPayments = ({ recentPayments }: RecentPaymentsProps) => {

    const payments = recentPayments.map(payment => ({
        id: payment.id,
        title: `Договор  №${payment.contract_id}`,
        subtitle: new Date(payment.payment_date).toLocaleDateString("ru-RU"),
        value: payment.amount.toLocaleString("ru-RU", {
            style: "currency",
            currency: "RUB"
        })  
    }));

    return (
        <section className="widget-list">
            <h2>
                Последние платежи
            </h2>

            <SimpleList items={payments} />
        </section>
    );
};

export default RecentPayments;