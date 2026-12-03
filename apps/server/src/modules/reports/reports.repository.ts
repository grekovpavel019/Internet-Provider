import type { ReportsResponse, ActiveContractReport } from "@packages/contracts";
import type { Role } from "@packages/contracts";
import { withRoleTransaction } from "../../db/withRoleTransaction.js";
import { getStatistics } from "../statistics/statistics.repository.js";

type ActiveContractReportRow = Omit<ActiveContractReport, "monthly_fee"> & {
    monthly_fee: string;
}

export async function getReports(role: Role): Promise<ReportsResponse> {
    const statistics = await getStatistics(role);
    const contractsResult = await withRoleTransaction(role, (client) => {
        return client.query<ActiveContractReportRow>(`
            SELECT * FROM provider.v_active_contracts_by_tariff    
        `);
    });

    const activeContracts: ActiveContractReport[] = contractsResult.rows.map(contract => (
        {
            ...contract,
            monthly_fee: Number(contract.monthly_fee)
        }
    ));

    return {
        statistics,
        activeContracts
    }
}