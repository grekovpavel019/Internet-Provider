import React from "react";

import DataTable from "@shared/components/DataTable";
import TableControls from "@shared/components/TableControls";
import Modal from "@shared/components/Modal";
import { useCrudModal } from "@shared/components/Modal/model/useCrudModal";
import Button from "@shared/components/Button";

import type { Client } from "@entities/client/model/types";
import { clients, columns } from "@entities/client/model/static";
import ClientForm from "@features/manage-client";
import type { ClientFormValues } from "@features/manage-client/model/types";
import { usePermissions } from "@entities/user";

const ClientsPage = (): React.JSX.Element => {

    const { openAdd, modal, openEdit, close } = useCrudModal<Client>();

    const canDelete = usePermissions("delete");
    const canCreate = usePermissions("create");
    const canUpdate = usePermissions("update");

    const onSubmit = (clientValues: ClientFormValues) => {
        if (!modal) return;

        if (modal.type === "add") {
            console.log("Добавлен", clientValues);
        }

        if (modal.type === "edit") {
            console.log("Изменен", modal.item.id, clientValues)
        }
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

            <DataTable 
                columns={columns}
                data={clients}

                getRowKey={getRowKey}

                actions={canUpdate || canDelete ? rowActions : undefined}
            />
        </>
    );
};

export default ClientsPage;