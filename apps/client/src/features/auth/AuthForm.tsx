import React, { useState } from "react";

import Button from "@shared/components/Button";

import { ROLES, useUser  } from "@entities/user"

import type { Role } from "@packages/contracts";

const AuthForm = (): React.JSX.Element => {

    const login = useUser((state) => state.login);
    const isLoading = useUser((state) => state.isLoading);
    const error = useUser((state) => state.error);

    const [selectedRole, setSelectedRole] = useState<Role>("guest");

    const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        login({ role: selectedRole });
    }

    return (
        <form 
            onSubmit={submitForm}
            className="w-[min(420px,100%)] p-8.75 flex flex-col gap-3 rounded-(--radius-card) shadow-(--shadow-card) bg-(--color-surface)"
        >
            <h1 className="h1">
                Авторизация
            </h1>

            <p className="text-[.95rem] text-(--color-text-secondary) mb-2.5">
                Панель управления интернет-провайдером
            </p>

            <div className="flex flex-col gap-2.5">
                <label htmlFor="roleSelect" className="text-[.8rem] font-bold">Выберите роль</label>
                <select 
                    id="roleSelect"
                    value={selectedRole}
                    disabled={isLoading}
                    onChange={(event) => setSelectedRole(event.target.value as Role)}
                    className="p-2.5 rounded-(--radius-input) outline-none border border-(--color-border) text-(--color-text-secondary) focus:border-(--color-primary)"
                >
                    {
                        Object.entries(ROLES).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))
                    }
                </select>
                
                <Button 
                    type="submit" 
                    variant="primary"
                    disabled={isLoading}
                >
                    {isLoading ? "Вход..." : "Войти в систему"}
                </Button>

                <span className="error-span text-center">{error ? error : ""}</span>
            </div>
        </form>
    );
};

export default AuthForm;