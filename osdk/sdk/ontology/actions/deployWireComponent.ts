import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployWireComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleSizeKb: {
      displayName: 'BundleSizeKb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    componentId: {
      displayName: 'ComponentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    componentName: {
      displayName: 'ComponentName';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runtimeTarget: {
      displayName: 'RuntimeTarget';
      multiplicity: false;
      nullable: false;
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
   * Enables a WireComponent and records the deployedAt timestamp.
   */
  export interface Params {
    readonly bundleSizeKb: ActionParam.PrimitiveType<'double'>;

    readonly componentId: ActionParam.PrimitiveType<'string'>;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runtimeTarget: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables a WireComponent and records the deployedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployWireComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployWireComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables a WireComponent and records the deployedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} bundleSizeKb
 * @param {ActionParam.PrimitiveType<"string">} componentId
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} runtimeTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployWireComponent extends ActionDefinition<deployWireComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployWireComponent';
    description: 'Enables a WireComponent and records the deployedAt timestamp.';
    displayName: 'Deploy Wire Component';
    modifiedEntities: {
      WireComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: deployWireComponent.ParamsDefinition;
    rid: 'ri.action.deploy-wire-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-wire-component';

    signatures: deployWireComponent.Signatures;
  };
  apiName: 'deployWireComponent';
  type: 'action';
  unsanitizedApiName: 'deploy-wire-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployWireComponent: deployWireComponent = {
  apiName: 'deployWireComponent',
  type: 'action',
  unsanitizedApiName: 'deploy-wire-component',
  osdkMetadata: $osdkMetadata,
};
