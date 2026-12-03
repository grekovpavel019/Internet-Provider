import type { DashboardResponse, RecentPayment } from "@packages/contracts";
import type { Role } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";
import { getStatistics } from "../statistics/statistics.repository.js";

type RecentPaymentRow = Omit<RecentPayment, "amount" | "payment_date"> & {
    amount: string;
    payment_date: Date;
}

export async function getDashboard(role: Role): Promise<DashboardResponse> {
    const statistics = await getStatistics(role);
    const paymentsResult = await withRoleTransaction(role, (client) => {
        return client.query<RecentPaymentRow>(`
           SELECT * FROM provider.v_recent_payments;
        `);
    });

    const recentPayments: RecentPayment[] = paymentsResult.rows.map(payment => (
        {
            ...payment,
            amount: Number(payment.amount),
            payment_date: payment.payment_date.toISOString()
        }
    ));

    return {
        statistics,
        recentPayments
    }
}