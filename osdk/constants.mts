export const REPO_FULL_NAME = "network-awai/app-wire" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-wire-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.wirecorridor" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWire" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wire Corridor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Wire Corridor network topology, corridor routing, and AIUEOS publication pipeline used in the app-wire product." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wire-corridor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WireCorridor": "corridorId",
  "AiueoNode": "nodeId",
  "WirePublication": "publicationId",
  "CorridorRoute": "routeId",
  "WireComponent": "componentId",
  "KotobaRegistryEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "activate-corridor": {
    "objectType": "WireCorridor",
    "primaryKey": "corridorId"
  },
  "register-aiueo-node": {
    "objectType": "AiueoNode",
    "primaryKey": "nodeId"
  },
  "publish-wire-artifact": {
    "objectType": "WirePublication",
    "primaryKey": "publicationId"
  },
  "deploy-wire-component": {
    "objectType": "WireComponent",
    "primaryKey": "componentId"
  },
  "validate-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
