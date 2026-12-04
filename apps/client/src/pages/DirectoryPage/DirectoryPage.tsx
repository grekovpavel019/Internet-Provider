import React from "react";

import DataTable from "@shared/components/DataTable";

import type {
    DirectoryName,
    DirectoryRow
} from "@packages/contracts";

import {
    directories,
    directoryOptions
} from "@entities/directory/model/static";

import { useDirectory } from "@entities/directory/model/useDirectory";

const DirectoriesPage = (): React.JSX.Element => {

    const {
        table,
        setTable,
        rows,
        isLoading,
        error
    } = useDirectory();

    const handleChange = (
        event: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setTable(event.target.value as DirectoryName);
    }

    const getRowKey = (row: DirectoryRow) => {
        if (table === "contract_service") {
            return `${row.contract_id}-${row.service_id}`;
        }

        return String(row.id);
    }

    return (
        <>
            <h1 className="h1 mb-6">
                Справочники и данные
            </h1>

            <div className="flex items-center gap-4 mb-6">
                <label htmlFor="directory">
                    Выберите таблицу:
                </label>

                <select
                    id="directory"
                    value={table}
                    onChange={handleChange}
                    className="border rounded-md p-2"
                >
                    {
                        directoryOptions.map(option => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))
                    }
                </select>
            </div>

            {error && (
                <div className="flex justify-center items-center text-(--color-danger) mb-4">
                    {error}
                </div>
            )}

            {
                isLoading ?
                (
                    <div className="flex justify-center items-center">
                        Загрузка данных...
                    </div>
                )
                : (
                    <DataTable
                        columns={directories[table].columns}
                        data={rows}
                        getRowKey={getRowKey}
                    />
                )
            }
        </>
    );
};

export default DirectoriesPage;