import React from "react";

import DataTable from "@shared/components/DataTable";
import TableControls from "@shared/components/TableControls";
import Modal from "@shared/components/Modal";
import { useCrudModal } from "@shared/components/Modal/model/useCrudModal";
import Button from "@shared/components/Button";

import type { Client } from "@packages/contracts";
import { columns } from "@entities/client/model/static";
import ClientForm from "@features/manage-client";
import type { ClientFormValues } from "@features/manage-client/model/types";
import { usePermissions } from "@entities/user";

import { useClients } from "@entities/client/model/useClients";
import type { TableControlsValues } from "@shared/components/TableControls/TableControls";

const ClientsPage = (): React.JSX.Element => {

    const { clients, error, isLoading, addClient, editClient, removeClient, setQuery, addresses } = useClients()

    const { openAdd, modal, openEdit, close } = useCrudModal<Client>();

    const canDelete = usePermissions("delete");
    const canCreate = usePermissions("create");
    const canUpdate = usePermissions("update");

    const onSubmit = async (clientValues: ClientFormValues) => {
        if (!modal) return;

        if (modal.type === "add") {
            await addClient(clientValues);
            close();
        }

        if (modal.type === "edit") {
            await editClient(modal.item.id, clientValues)
            close();
        }
    }
    
    const handleApply = (values: TableControlsValues) => {
        setQuery({ 
            search: values.search,
            address: values.filter, 
            sortOrder: values.sort === "desc" ? "desc" : "asc"
        });
    }

    const getRowKey = (row: Client) => {
        return row.id;
    }

    const rowActions = (client: Client) => {
        return (
            <div className="pr-2 inline-flex gap-2">
                {
                    canUpdate &&
                    <Button
                        onClick={() => openEdit(client)}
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
                        onClick={() => removeClient(client.id)}
                    >
                        Удалить
                    </Button>
                }
            </div>
        )
    }

    return (
        <>
            <h1 className="h1 mb-6">Клиенты</h1>

            <TableControls 
                onAdd={canCreate ? openAdd : undefined}
                onApply={handleApply}
                filterOptions={addresses.map((address) => ({ label: address, value: address}))}
            />

            <Modal
                isOpen={modal !== null}
                onClose={close}
                title={modal?.type === "add" ? "Добавить клиента" : "Изменить клиента"}
            >
                {
                    modal !== null && 
                    <ClientForm 
                        mode={modal.type}
                        onSubmit={onSubmit}
                        initialValues={modal.type === "edit" ? modal.item : undefined}
                    />
                }
            </Modal>

            {error && (
                <div className="flex justify-center items-center text-(--color-danger) mb-4">
                    {error}
                </div>
            )}

            {
                isLoading ? 
                ( <div className="flex justify-center items-center">Загрузка клиентов...</div> ) 
                : (
                    <DataTable 
                        columns={columns}
                        data={clients}
                        getRowKey={getRowKey}
                        actions={canUpdate || canDelete ? rowActions : undefined}
                    />
                )
            }
            
        </>
    );
};

export default ClientsPage;