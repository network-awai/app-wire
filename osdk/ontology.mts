import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAiueoNode = defineObject({
  apiName: "AiueoNode",
  displayName: "AIUEO Node",
  pluralDisplayName: "AIUEO Nodes",
  description: "A single node in the AIUEO graph representing a logical processing unit within the wire corridor topology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeLabel: str(),
    nodeIndex: int(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorridorRoute = defineObject({
  apiName: "CorridorRoute",
  displayName: "Corridor Route",
  pluralDisplayName: "Corridor Routes",
  description: "A directed path through the AIUEO node graph that defines the traversal order for wire corridor execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    hopCount: int(),
    latencyBudgetMs: dbl(),
    isLocked: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireComponent = defineObject({
  apiName: "WireComponent",
  displayName: "Wire Component",
  pluralDisplayName: "Wire Components",
  description: "A deployable unit of the wire-mcp-component application, encompassing ClojureScript and TypeScript artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    buildVersion: str(),
    isDeployed: bool(),
    deployedAt: ts(),
    artifactSizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "A validated entry in the Kotoba S-form registry, binding domain concepts to ontology definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    isValidated: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireCorridor = defineObject({
  apiName: "WireCorridor",
  displayName: "Wire Corridor",
  pluralDisplayName: "Wire Corridors",
  description: "The top-level corridor artifact that aggregates AIUEO nodes, routes, and components into a deployable WASM pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    corridorName: str(),
    wasmProvenanceHash: str(),
    isActive: bool(),
    activatedAt: ts(),
    totalNodeCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWirePublication = defineObject({
  apiName: "WirePublication",
  displayName: "Wire Publication",
  pluralDisplayName: "Wire Publications",
  description: "A publication record that tracks the release and distribution of a wire corridor artifact to downstream consumers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTag: str(),
    isPublished: bool(),
    publishedAt: ts(),
    downstreamCount: int(),
    publicationDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "corridor",
      displayName: "corridor",
      pluralDisplayName: "corridor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteTraversesNode = defineLink({
  apiName: "routeTraversesNode",
  one: {
    object: objCorridorRoute,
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
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorridorDeploysComponent = defineLink({
  apiName: "corridorDeploysComponent",
  one: {
    object: objWireCorridor,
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
      apiName: "corridor",
      displayName: "corridor",
      pluralDisplayName: "corridor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentPublishesVia = defineLink({
  apiName: "componentPublishesVia",
  one: {
    object: objWireComponent,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWirePublication,
    metadata: {
      apiName: "component",
      displayName: "component",
      pluralDisplayName: "component",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryGovernsComponent = defineLink({
  apiName: "registryEntryGovernsComponent",
  one: {
    object: objKotobaRegistryEntry,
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
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "wireCorridorAiueoToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "wireCorridorAiueoGovernedRecords",
      displayName: "wireCorridorAiueoGovernedRecords",
      pluralDisplayName: "wireCorridorAiueoGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueoNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "wireCorridorAiueoToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "wireCorridorAiueoDomainItems",
      displayName: "wireCorridorAiueoDomainItems",
      pluralDisplayName: "wireCorridorAiueoDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueoNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAiueoNode = defineCreateObjectAction({
  objectType: objAiueoNode,
  apiName: "register-aiueo-node",
  displayName: "Register AIUEO Node",
  description: "Registers a new AIUEO node into the corridor graph, assigning its ordinal index and initial egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeLabel: reqStr(),
    nodeIndex: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCorridor = defineCreateObjectAction({
  objectType: objWireCorridor,
  apiName: "activate-corridor",
  displayName: "Activate Wire Corridor",
  description: "Activates a wire corridor for production use, validating that all contained nodes and routes are in a consistent state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    corridorName: reqStr(),
    wasmProvenanceHash: reqStr(),
    isActive: reqBool(),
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
  description: "Deploys a wire component artifact to the target environment, recording deployment timestamp and artifact size.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    buildVersion: reqStr(),
    isDeployed: reqBool(),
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
  description: "Creates a publication record for a wire component, distributing the artifact to downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTag: reqStr(),
    isPublished: reqBool(),
    publishedAt: reqTs(),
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
  description: "Runs Kotoba S-form validation against a registry entry, computing the validation digest and setting execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conceptName: reqStr(),
    isValidated: reqBool(),
    validatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
