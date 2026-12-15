import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishWireArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactFormat: {
      displayName: 'ArtifactFormat';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationTitle: {
      displayName: 'PublicationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a WirePublication as published and records the publishedAt timestamp.
   */
  export interface Params {
    readonly artifactFormat: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publicationTitle: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a WirePublication as published and records the publishedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishWireArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishWireArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a WirePublication as published and records the publishedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"string">} publicationTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface publishWireArtifact extends ActionDefinition<publishWireArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishWireArtifact';
    description: 'Marks a WirePublication as published and records the publishedAt timestamp.';
    displayName: 'Publish Wire Artifact';
    modifiedEntities: {
      WirePublication: {
        created: true;
        modified: false;
      };
    };
    parameters: publishWireArtifact.ParamsDefinition;
    rid: 'ri.action.publish-wire-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-wire-artifact';

    signatures: publishWireArtifact.Signatures;
  };
  apiName: 'publishWireArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-wire-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishWireArtifact: publishWireArtifact = {
  apiName: 'publishWireArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-wire-artifact',
  osdkMetadata: $osdkMetadata,
};
