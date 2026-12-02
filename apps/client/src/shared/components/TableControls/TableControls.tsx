import React from "react";
import Button from "../Button";
import Input from "../Input";

export type TableControlsValues = {
    search: string;
    filter: string;
    sort: string;
}

type FilterOption = {
    label: string;
    value: string;
}

type TableControlsProps = {
    onAdd?: () => void;
    onApply: (values: TableControlsValues) => void;
    filterOptions: FilterOption[];
}

const TableControls = ({ onAdd, onApply, filterOptions }: TableControlsProps): React.JSX.Element => {

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const search = formData.get("search")?.toString() ?? ""
        const filter = formData.get("filter")?.toString() ?? ""
        const sort = formData.get("sort")?.toString() ?? "asc"

        onApply({ search, filter, sort })
    }

    return (
        <div className="mb-5 rounded-(--radius-card) border border-(--color-border-soft) bg-(--color-surface) p-5 shadow-(--shadow-panel)">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-(--color-foreground)">
                    Управление таблицей
                </h2>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                    >
                        Печать
                    </Button>

                    {
                        onAdd && 
                        <Button
                            type="button"
                            onClick={onAdd}
                            variant="primary"
                        >
                            + Добавить
                        </Button>
                    }
                </div>
            </div>

            <div className="border-t border-(--color-border-soft) pt-4">
                <form 
                    onSubmit={(event) => handleSubmit(event)}
                    className="flex flex-wrap items-end gap-3"
                >

                    <Input 
                        label="Поиск"
                        id="table-search"
                        name="search"
                        type="search"
                        placeholder="Поиск..."
                        containerClassName="min-w-50"
                    />

                    <div className="flex min-w-40 flex-col gap-1.5">
                        <label
                            htmlFor="table-filter"
                            className="text-xs font-medium text-(--color-text-secondary)"
                        >
                            Фильтрация
                        </label>
                        <select
                            id="table-filter"
                            defaultValue=""
                            name="filter"
                            className="h-(--input-height) w-full cursor-pointer rounded-(--radius-input) border border-(--color-border) bg-(--color-surface) px-3 text-sm text-(--color-foreground) outline-none focus:border-(--color-focus) focus:shadow-(--focus-ring)"
                        >
                            <option value="">Все записи</option>
                            {
                                filterOptions.map(option => (
                                    <option key={option.value} value={option.value}>{option.label}</option>
                                ))
                            }
                        </select>
                    </div>

                    <div className="flex min-w-40 flex-col gap-1.5">
                        <label
                            htmlFor="table-sort"
                            className="text-xs font-medium text-(--color-text-secondary)"
                        >
                            Сортировка
                        </label>
                        <select
                            id="table-sort"
                            defaultValue="asc"
                            name="sort"
                            className="h-(--input-height) w-full cursor-pointer rounded-(--radius-input) border border-(--color-border) bg-(--color-surface) px-3 text-sm text-(--color-foreground) outline-none focus:border-(--color-focus) focus:shadow-(--focus-ring)"
                        >
                            <option value="asc">По возрастанию</option>
                            <option value="desc">По убыванию</option>
                        </select>
                    </div>

                    <Button
                        type="submit"
                        variant="secondary"
                    >
                        Применить
                    </Button>

                </form>
            </div>
        </div>
    );
};

export default TableControls;
