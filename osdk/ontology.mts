import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-wire under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWireCorridor = defineObject({
  apiName: "WireCorridor",
  displayName: "Wire Corridor",
  pluralDisplayName: "Wire Corridors",
  description: "A logical corridor representing a network path segment within the Wire Corridor topology.",
  primaryKeyPropertyApiName: "corridorId",
  titlePropertyApiName: "corridorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    corridorId: str(),
    corridorName: str(),
    bandwidthMbps: dbl(),
    latencyMs: int(),
    isActive: bool(),
    lastModified: ts(),
    routeId: str(),
    publicationId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueoNode = defineObject({
  apiName: "AiueoNode",
  displayName: "AIUEO Node",
  pluralDisplayName: "AIUEO Nodes",
  description: "A node in the AIUEOS network graph, representing a compute or routing endpoint.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeName: str(),
    nodeType: str(),
    capacityUnits: int(),
    isOnline: bool(),
    registeredAt: ts(),
    corridorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWirePublication = defineObject({
  apiName: "WirePublication",
  displayName: "Wire Publication",
  pluralDisplayName: "Wire Publications",
  description: "A published artifact or manifest within the Wire Corridor publication pipeline.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationTitle: str(),
    artifactFormat: str(),
    version: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorridorRoute = defineObject({
  apiName: "CorridorRoute",
  displayName: "Corridor Route",
  pluralDisplayName: "Corridor Routes",
  description: "A defined route through one or more corridors connecting AIUEO nodes.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    hopCount: int(),
    totalLatencyMs: int(),
    isPrimary: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireComponent = defineObject({
  apiName: "WireComponent",
  displayName: "Wire Component",
  pluralDisplayName: "Wire Components",
  description: "A deployable software component within the Wire MCP component system.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    runtimeTarget: str(),
    bundleSizeKb: dbl(),
    isEnabled: bool(),
    deployedAt: ts(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "An entry in the Kotoba S-form registry mapping domain concepts to ontology types.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    conceptName: str(),
    mappedObjectType: str(),
    registryVersion: str(),
    isValid: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCorridorContainsNode = defineLink({
  apiName: "corridorContainsNode",
  one: {
    object: objWireCorridor,
    metadata: {
      apiName: "nodes",
      displayName: "nodes",
      pluralDisplayName: "nodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueoNode,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "corridorId",
});

export const linkRouteTraversesCorridor = defineLink({
  apiName: "routeTraversesCorridor",
  one: {
    object: objCorridorRoute,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireCorridor,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkNodeHostsComponent = defineLink({
  apiName: "nodeHostsComponent",
  one: {
    object: objAiueoNode,
    metadata: {
      apiName: "components",
      displayName: "components",
      pluralDisplayName: "components",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireComponent,
    metadata: {
      apiName: "hostNodes",
      displayName: "hostNodes",
      pluralDisplayName: "hostNodes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkPublicationBelongsToCorridor = defineLink({
  apiName: "publicationBelongsToCorridor",
  one: {
    object: objWirePublication,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireCorridor,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const linkRegistryEntryMapsConcept = defineLink({
  apiName: "registryEntryMapsConcept",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireCorridor,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionActivateCorridor = defineCreateObjectAction({
  objectType: objWireCorridor,
  apiName: "activate-corridor",
  displayName: "Activate Corridor",
  description: "Sets isActive to true on a WireCorridor, making it available for routing.",
  status: "active",
  parameterConfiguration: {
    corridorId: reqStr(),
    corridorName: reqStr(),
    bandwidthMbps: reqDbl(),
    latencyMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAiueoNode = defineCreateObjectAction({
  objectType: objAiueoNode,
  apiName: "register-aiueo-node",
  displayName: "Register AIUEO Node",
  description: "Registers a new AIUEO node in the network graph and sets isOnline to true.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    capacityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWireArtifact = defineCreateObjectAction({
  objectType: objWirePublication,
  apiName: "publish-wire-artifact",
  displayName: "Publish Wire Artifact",
  description: "Marks a WirePublication as published and records the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationTitle: reqStr(),
    artifactFormat: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployWireComponent = defineCreateObjectAction({
  objectType: objWireComponent,
  apiName: "deploy-wire-component",
  displayName: "Deploy Wire Component",
  description: "Enables a WireComponent and records the deployedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    runtimeTarget: reqStr(),
    bundleSizeKb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaEntry = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "validate-kotoba-entry",
  displayName: "Validate Kotoba Entry",
  description: "Runs validation on a KotobaRegistryEntry and updates the isValid flag.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    conceptName: reqStr(),
    mappedObjectType: reqStr(),
    registryVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
