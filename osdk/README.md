<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-wire — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-wire-v1`
- **Display Name**: Wire Corridor AIUEO Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `wireCorridorAiueoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `wireCorridorAiueoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AiueoNode` (PK: `entityId`) — A single node in the AIUEO graph representing a logical processing unit within the wire corridor topology.
- `CorridorRoute` (PK: `entityId`) — A directed path through the AIUEO node graph that defines the traversal order for wire corridor execution.
- `WireComponent` (PK: `entityId`) — A deployable unit of the wire-mcp-component application, encompassing ClojureScript and TypeScript artifacts.
- `KotobaRegistryEntry` (PK: `entityId`) — A validated entry in the Kotoba S-form registry, binding domain concepts to ontology definitions.
- `WireCorridor` (PK: `entityId`) — The top-level corridor artifact that aggregates AIUEO nodes, routes, and components into a deployable WASM pipeline.
- `WirePublication` (PK: `entityId`) — A publication record that tracks the release and distribution of a wire corridor artifact to downstream consumers.
