import React from "react";
import DataTable from "@shared/components/DataTable";
import { columns } from "@entities/errors/model/static";

import { useErrors } from "@entities/errors/model/useErrors";

const ErrorsPage = (): React.JSX.Element => {

    const { errorLog, isLoading, error } = useErrors();
    console.log(errorLog);
    console.log(Array.isArray(errorLog));

    if (error) {
        return <div className="error-span flex justify-center">{error}</div>
    }

    return (
        <>
            <h1 className="h1 mb-5">Журнал ошибок</h1>
            
            {
                isLoading ? 
                ( <div className="flex justify-center items-center">Загрузка клиентов...</div> ) 
                : (
                    <DataTable 
                        columns={columns}
                        data={errorLog}
                        getRowKey={(error) => error.id}
                    />
                )
            }
            
        </>
    );
};

export default ErrorsPage;