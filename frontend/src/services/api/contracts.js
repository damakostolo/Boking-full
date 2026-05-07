import contractsJson from "../../../docs/api-contracts.json";

export const apiContracts = contractsJson;

export const contractById = Object.fromEntries(
  contractsJson.endpoints.map((endpoint) => [endpoint.id, endpoint])
);