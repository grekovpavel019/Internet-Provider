import React from "react";

import type { ActiveContractReport } from "@packages/contracts";

import SimpleList from "@shared/components/SimpleList";

type ActiveContractsProps = {
    activeContracts: ActiveContractReport[]
}

const ActiveContracts = ({ activeContracts }: ActiveContractsProps): React.JSX.Element => {

    const contracts = activeContracts.map((contract) => ({
        id: contract.contract_id,
        title: contract.tariff_name,
        value: contract.monthly_fee.toLocaleString("ru-RU", {
            style: "currency",
            currency: "RUB"
        })
    }))

    return (
        <section className="widget-list">
            <h2>
                Активные договоры по тарифам
            </h2>

            <SimpleList items={contracts} />
        </section>
    );
};

export default ActiveContracts;