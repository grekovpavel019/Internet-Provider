import React from "react";

import DataTable from "@shared/components/DataTable";
import Modal from "@shared/components/Modal";
import { useCrudModal } from "@shared/components/Modal/model/useCrudModal";
import Button from "@shared/components/Button";

import type {
    Contract,
    CreateContractRequest
} from "@packages/contracts";

import { columns } from "@entities/contract/model/static";
import { useContracts } from "@entities/contract/model/useContracts";
import ContractForm from "@features/manage-contract/ui/ContractForm";
import { usePermissions } from "@entities/user";

const ContractsPage = (): React.JSX.Element => {

    const {
        contracts,
        error,
        isLoading,
        addContract,
        editContract,
        removeContract
    } = useContracts();

    const {
        openAdd,
        modal,
        openEdit,
        close
    } = useCrudModal<Contract>();

    const canDelete = usePermissions("delete");
    const canCreate = usePermissions("create");
    const canUpdate = usePermissions("update");

    const onSubmit = async (
        contractValues: CreateContractRequest
    ) => {
        if (!modal) return;

        if (modal.type === "add") {
            const success = await addContract(contractValues);

            if (success) close();
        }

        if (modal.type === "edit") {
            const success = await editContract(
                modal.item.id,
                contractValues
            );

            if (success) close();
        }
    }

    const getRowKey = (row: Contract) => {
        return row.id;
    }

    const rowActions = (contract: Contract) => {
        return (
            <div className="pr-2 inline-flex gap-2">
                {
                    canUpdate &&
                    <Button
                        onClick={() => openEdit(contract)}
                        className="text-(--color-primary)"
                        variant="ghost"
                    >
                        Изменить
                    </Button>
                }

                {
                    canDelete &&
                    <Button
                        variant="ghost"
                        className="text-(--color-danger)"
                        onClick={() => removeContract(contract.id)}
                    >
                        Удалить
                    </Button>
                }
            </div>
        );
    }

    return (
        <>
            <h1 className="h1 mb-6">Договоры</h1>

            {
                canCreate &&
                <div className="mb-4">
                    <Button onClick={openAdd}>
                        Добавить договор
                    </Button>
                </div>
            }

            <Modal
                isOpen={modal !== null}
                onClose={close}
                title={
                    modal?.type === "add"
                        ? "Добавить договор"
                        : "Изменить договор"
                }
            >
                {
                    modal !== null &&
                    <ContractForm
                        key={
                            modal.type === "edit"
                                ? `edit-${modal.item.id}`
                                : "add"
                        }
                        mode={modal.type}
                        onSubmit={onSubmit}
                        initialValues={
                            modal.type === "edit"
                                ? modal.item
                                : undefined
                        }
                    />
                }

                {error && (
                    <div className="text-(--color-danger) mt-4">
                        {error}
                    </div>
                )}
            </Modal>

            {error && modal === null && (
                <div className="flex justify-center items-center text-(--color-danger) mb-4">
                    {error}
                </div>
            )}

            {
                isLoading ?
                (
                    <div className="flex justify-center items-center">
                        Загрузка договоров...
                    </div>
                )
                : (
                    <DataTable
                        columns={columns}
                        data={contracts}
                        getRowKey={getRowKey}
                        actions={
                            canUpdate || canDelete
                                ? rowActions
                                : undefined
                        }
                    />
                )
            }
        </>
    );
};

export default ContractsPage;