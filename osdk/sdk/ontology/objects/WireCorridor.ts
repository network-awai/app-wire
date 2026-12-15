import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AiueoNode } from './AiueoNode.js';
import type { CorridorRoute } from './CorridorRoute.js';
import type { WirePublication } from './WirePublication.js';
import type { KotobaRegistryEntry } from './KotobaRegistryEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WireCorridor {
  export type PropertyKeys =
    | 'bandwidthMbps'
    | 'corridorId'
    | 'corridorName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastModified'
    | 'latencyMs'
    | 'publicationId'
    | 'routeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly nodes: AiueoNode.ObjectSet;
    readonly publications: $SingleLinkAccessor<WirePublication>;
    readonly registryEntries: $SingleLinkAccessor<KotobaRegistryEntry>;
    readonly routes: $SingleLinkAccessor<CorridorRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandwidthMbps'
     */
    readonly bandwidthMbps: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorridorId'
     */
    readonly corridorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CorridorName'
     */
    readonly corridorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LatencyMs'
     */
    readonly latencyMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationId'
     */
    readonly publicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WireCorridor, WireCorridor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WireCorridor.Props = keyof WireCorridor.Props,
  > = $Osdk.Instance<WireCorridor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WireCorridor.Props = keyof WireCorridor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WireCorridor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WireCorridor';
  primaryKeyApiName: 'corridorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WireCorridor.ObjectSet;
    props: WireCorridor.Props;
    linksType: WireCorridor.Links;
    strictProps: WireCorridor.StrictProps;
    requiredProps: 'corridorId';
    apiName: 'WireCorridor';
    description: 'A logical corridor representing a network path segment within the Wire Corridor topology.';
    displayName: 'Wire Corridor';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      nodes: $ObjectMetadata.Link<AiueoNode, true>;
      publications: $ObjectMetadata.Link<WirePublication, false>;
      registryEntries: $ObjectMetadata.Link<KotobaRegistryEntry, false>;
      routes: $ObjectMetadata.Link<CorridorRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'corridorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandwidthMbps'
       */
      bandwidthMbps: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorridorId'
       */
      corridorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorridorName'
       */
      corridorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LatencyMs'
       */
      latencyMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationId'
       */
      publicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WireCorridor';
    status: 'ACTIVE';
    titleProperty: 'corridorId';
    type: 'object';
    visibility: undefined;
  };
}

export const WireCorridor = {
  type: 'object',
  apiName: 'WireCorridor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'corridorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WireCorridor',
  },
} satisfies WireCorridor & { internalDoNotUseMetadata: { rid: string } } as WireCorridor;
