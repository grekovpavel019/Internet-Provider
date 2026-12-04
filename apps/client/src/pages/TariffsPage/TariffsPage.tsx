import React from "react";
import DataTable from "@shared/components/DataTable";
import { columns } from "@entities/tariff/model/static";
import { useTariffs } from "@entities/tariff/model/useTariffs";

const TariffsPage = (): React.JSX.Element => {
    const { tariffs, isLoading, error } = useTariffs();

    return (
        <>
            <h1 className="h1 mb-5">Тарифы</h1>

            {isLoading ? (
                <p>Загрузка...</p>
            ) : error ? (
                <p className="text-(--color-danger)">{error}</p>
            ) : (
                <DataTable
                    columns={columns}
                    data={tariffs}
                    getRowKey={(tariff) => tariff.id}
                />
            )}
        </>
    );
};

export default TariffsPage;