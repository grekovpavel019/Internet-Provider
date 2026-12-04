import React from "react";

const AboutPage = (): React.JSX.Element => {
    return (
        <>
            <h1 className="h1 mb-6">О программе</h1>

            <div className="flex flex-col gap-6">

                <section className="border rounded-lg p-6">
                    <div className="flex items-center gap-4 mb-4">
                        <h2 className="text-3xl font-semibold text-(--color-primary)">
                            NetControl
                        </h2>

                        <span className="text-sm opacity-60">
                            Версия 1.0.0
                        </span>
                    </div>

                    <p className="text-lg mb-3">
                        Информационная система интернет-провайдера
                    </p>

                    <p className="leading-relaxed">
                        NetControl — информационная система,
                        предназначенная для автоматизации учёта
                        клиентов, договоров, тарифов, подключений
                        и платежей интернет-провайдера.
                        Программа обеспечивает централизованное
                        хранение данных, управление записями
                        и получение статистической информации.
                    </p>
                </section>

                <section className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        Основные возможности
                    </h2>

                    <ul className="list-disc pl-5 space-y-2">
                        <li>Управление клиентами и договорами</li>
                        <li>Просмотр тарифов и дополнительных услуг</li>
                        <li>Поиск, фильтрация и сортировка данных</li>
                        <li>Просмотр платежей и подключений</li>
                        <li>Формирование статистики и отчётов</li>
                        <li>Разграничение прав доступа</li>
                        <li>Ведение журнала ошибок</li>
                    </ul>
                </section>

                <section className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        Используемые технологии
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-2">
                                Клиентская часть
                            </h3>

                            <p>React, TypeScript, Vite, Tailwind CSS</p>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">
                                Серверная часть
                            </h3>

                            <p>Node.js, Express, TypeScript</p>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">
                                База данных
                            </h3>

                            <p>PostgreSQL</p>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-2">
                                Дополнительные технологии
                            </h3>

                            <p>Docker, OpenAPI, Zod, Git</p>
                        </div>
                    </div>
                </section>

                <section className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        Информация о разработчике
                    </h2>

                    <div className="space-y-2">
                        <p>
                            <span className="font-medium">
                                Разработчик:
                            </span>{" "}
                            Греков Павел Александрович
                        </p>

                        <p>
                            <span className="font-medium">
                                Направление подготовки:
                            </span>{" "}
                            Программная инженерия
                        </p>

                        <p>
                            <span className="font-medium">
                                Учебная группа:
                            </span>{" "}
                            О-24-ПРИ-РПС-Б
                        </p>

                        <p>
                            <span className="font-medium">
                                Год разработки:
                            </span>{" "}
                            2026
                        </p>
                    </div>
                </section>

                <footer className="text-center text-sm opacity-50 py-4">
                    © 2026 NetControl — курсовой проект
                </footer>

            </div>
        </>
    );
};

export default AboutPage;