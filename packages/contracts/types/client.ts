import type { components } from "../generated/openapi";
import type { paths } from "../generated/openapi";

export type Client = components["schemas"]["Client"];
export type CreateClientRequest = components["schemas"]["CreateClientRequest"];
export type UpdateClientRequest = components["schemas"]["UpdateClientRequest"];

export type GetClientsQuery = NonNullable<
    paths["/api/clients"]["get"]["parameters"]["query"]
>;