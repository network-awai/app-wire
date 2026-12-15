import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAiueoNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityUnits: {
      displayName: 'CapacityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    corridorId: {
      displayName: 'CorridorId';
      multiplicity: false;
      nullable: true;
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeType: {
      displayName: 'NodeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new AIUEO node in the network graph and sets isOnline to true.
   */
  export interface Params {
    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly corridorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new AIUEO node in the network graph and sets isOnline to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAiueoNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAiueoNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new AIUEO node in the network graph and sets isOnline to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"string">} [corridorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAiueoNode extends ActionDefinition<registerAiueoNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAiueoNode';
    description: 'Registers a new AIUEO node in the network graph and sets isOnline to true.';
    displayName: 'Register AIUEO Node';
    modifiedEntities: {
      AiueoNode: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAiueoNode.ParamsDefinition;
    rid: 'ri.action.register-aiueo-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-aiueo-node';

    signatures: registerAiueoNode.Signatures;
  };
  apiName: 'registerAiueoNode';
  type: 'action';
  unsanitizedApiName: 'register-aiueo-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAiueoNode: registerAiueoNode = {
  apiName: 'registerAiueoNode',
  type: 'action',
  unsanitizedApiName: 'register-aiueo-node',
  osdkMetadata: $osdkMetadata,
};
