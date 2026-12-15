import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCorridor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandwidthMbps: {
      displayName: 'BandwidthMbps';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    corridorId: {
      displayName: 'CorridorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    corridorName: {
      displayName: 'CorridorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets isActive to true on a WireCorridor, making it available for routing.
   */
  export interface Params {
    readonly bandwidthMbps: ActionParam.PrimitiveType<'double'>;

    readonly corridorId: ActionParam.PrimitiveType<'string'>;

    readonly corridorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly latencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly publicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to true on a WireCorridor, making it available for routing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCorridor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCorridor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to true on a WireCorridor, making it available for routing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bandwidthMbps
 * @param {ActionParam.PrimitiveType<"string">} corridorId
 * @param {ActionParam.PrimitiveType<"string">} corridorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} latencyMs
 * @param {ActionParam.PrimitiveType<"string">} [publicationId]
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCorridor extends ActionDefinition<activateCorridor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCorridor';
    description: 'Sets isActive to true on a WireCorridor, making it available for routing.';
    displayName: 'Activate Corridor';
    modifiedEntities: {
      WireCorridor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCorridor.ParamsDefinition;
    rid: 'ri.action.activate-corridor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-corridor';

    signatures: activateCorridor.Signatures;
  };
  apiName: 'activateCorridor';
  type: 'action';
  unsanitizedApiName: 'activate-corridor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCorridor: activateCorridor = {
  apiName: 'activateCorridor',
  type: 'action',
  unsanitizedApiName: 'activate-corridor',
  osdkMetadata: $osdkMetadata,
};
