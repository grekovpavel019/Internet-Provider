import React, { useState } from "react";

import Button from "@shared/components/Button";

import { ROLES, useUser  } from "@entities/user"
import { useNavigate } from "react-router";

import type { Role } from "@packages/contracts";

const AuthForm = (): React.JSX.Element => {

    const navigate = useNavigate();

    const login = useUser((state) => state.login);

    const [selectedRole, setSelectedRole] = useState<Role>("guest");

    const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        login(selectedRole);

        navigate("/main");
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
                >
                    Войти в систему
                </Button>
            </div>
        </form>
    );
};

export default AuthForm;