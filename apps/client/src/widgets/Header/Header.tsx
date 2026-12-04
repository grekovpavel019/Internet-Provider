import React from "react";

import { useLocation } from "react-router";

import { ROLES, useUser } from "@entities/user";

import { navigation } from "@shared/config/navigation";

const Header = (): React.JSX.Element => {

    const role = useUser((state) => state.role);

    const location = useLocation();

        const currentPage = navigation
        .flatMap(group => group.items)
        .find(item => item.path === location.pathname);

        const currentPageLabel = (currentPage?.label ?? "Неизвестная страница")
        

    return (
        <header className="px-8 h-17.5 shrink-0 flex items-center justify-between text-(--color-text-secondary) bg-(--color-surface) border-b border-(--color-border-soft) print:hidden">
            <span>{currentPageLabel}</span>
            <span>{role !== null ? ROLES[role] : ""}</span>
        </header>
    );
};

export default Header;