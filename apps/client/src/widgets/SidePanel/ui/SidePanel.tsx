import React from "react";

import { navigation } from "@shared/config/navigation";

import { useUser } from "@entities/user";

import Button from "@shared/components/Button";

import { Link, NavLink } from "react-router";

const SidePanel = (): React.JSX.Element => {

    const logout = useUser((state) => state.logout);
    const isLoading = useUser((state) => state.isLoading);
    const error = useUser((state) => state.error);

    return (
        <aside className="w-60 flex flex-col shrink-0 bg-(--color-sidebar) text-(--color-sidebar-text) print:hidden">
            <Link to="/main" className="p-6.25 flex items-center gap-4 outline-none">
                <span className="text-[2rem] text-(--color-primary-hover)">
                    ◉
                </span>


                <div className="flex flex-col">
                    <h1 className="text-[21px] text-(--color-sidebar-foreground) tracking-tight font-bold">Provider</h1>
                    <small className="text-[.7rem]">Интерент-провадер</small>
                </div>
            </Link>

            <div className="nav-caption">УПРАВЛЕНИЕ</div>

            <nav className="min-h-0 flex-1 overflow-y-auto px-2.5 flex flex-col gap-0.75">
                {
                    navigation.map((group) => (
                        <React.Fragment key={group.title}>
                            <div className="nav-caption">
                                {group.title}
                            </div>

                            {
                                group.items.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={({ isActive }) => 
                                            isActive ? "nav-link active" : "nav-link"
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))
                            }
                        </React.Fragment>
                    ))
                }
            </nav>

            <div className="px-5 py-4.5 flex flex-col items-start gap-2 border-t border-(--color-secondary-hover)">
                <Button 
                    onClick={logout}
                    variant="ghost"
                    type="button"
                    className="hover:underline"
                    disabled={isLoading}
                >
                    {isLoading ? "Выход..." : "Выйти из системы"}
                </Button>
                <span className="error-span">{error ? error : ""}</span>
            </div>
        </aside>
    );
};

export default SidePanel;