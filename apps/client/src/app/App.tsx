import React, { useEffect } from "react";

import { BrowserRouter, Routes, Route } from "react-router";

import "./styles/reset.css"
import "./styles/variables.css"
import "./styles/utility.css"
import "./styles/index.css"

import PublicLayout from "./layouts/PublicLayout";
import AuthPage from "@pages/AuthPage";

import ProtectedLayout from "./layouts/ProtectedLayout";
import MainLayout from "./layouts/MainLayout";
import DashboardPage from "@pages/DashboardPage";
import ReportsPage from "@pages/ReportsPage";
import ClientsPage from "@pages/ClientsPage";
import ErrorsPage from "@pages/ErrorsPage";
import TariffsPage from "@pages/TariffsPage";
import ContractsPage from "@pages/ContractsPage/ContractsPage";
import DirectoriesPage from "@pages/DirectoryPage";
import AboutPage from "@pages/AboutPage";

import { useUser } from "@entities/user";

const App = (): React.JSX.Element => {

    const initialize = useUser((state) => state.initialize);

    useEffect(() => {
        initialize();
    }, [initialize]);

    return (
        <BrowserRouter>
            <Routes>
                <Route element={ <PublicLayout /> }>
                    <Route path="/" element={ <AuthPage />} />
                </Route>
                
                <Route element={ <ProtectedLayout /> } >
                    <Route element={ <MainLayout /> }>
                        <Route path="/main" element={ <DashboardPage /> } />
                        <Route path="/reports" element={ <ReportsPage /> } />
                        <Route path="/clients" element={ <ClientsPage /> } />
                        <Route path="/tariffs" element={ <TariffsPage /> } />
                        <Route path="/error-logs" element={ <ErrorsPage /> } />
                        <Route path="/contracts" element={<ContractsPage />} />
                        <Route path="/directories" element={<DirectoriesPage />} />
                        <Route path="/about-program" element={<AboutPage />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;