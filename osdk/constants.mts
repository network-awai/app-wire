export const REPO_FULL_NAME = "network-awai/app-wire" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-wire-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.wirecorridoraiueo" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppWire" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wire Corridor AIUEO Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the network-awai/app-wire system, modelling AIUEO nodes, corridor routes, wire components, Kotoba registry entries, and publication artifacts across the WASM-to-TypeScript deploy" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "wireCorridorAiueoToRepositoryAnchor",
    "fromObject": "AiueoNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "wireCorridorAiueoToCanonicalParent",
    "fromObject": "AiueoNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/wire-corridor-aiueo-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AiueoNode": "entityId",
  "CorridorRoute": "entityId",
  "WireComponent": "entityId",
  "KotobaRegistryEntry": "entityId",
  "WireCorridor": "entityId",
  "WirePublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-aiueo-node": {
    "objectType": "AiueoNode",
    "primaryKey": "entityId"
  },
  "activate-corridor": {
    "objectType": "WireCorridor",
    "primaryKey": "entityId"
  },
  "deploy-wire-component": {
    "objectType": "WireComponent",
    "primaryKey": "entityId"
  },
  "publish-wire-artifact": {
    "objectType": "WirePublication",
    "primaryKey": "entityId"
  },
  "validate-kotoba-entry": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
