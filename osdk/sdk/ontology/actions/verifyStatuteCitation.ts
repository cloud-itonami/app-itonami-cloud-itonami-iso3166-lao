import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatuteCitation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationReference: {
      displayName: 'CitationReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citationVerified: {
      displayName: 'CitationVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteTitle: {
      displayName: 'StatuteTitle';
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
   * Marks a statute catalog entry's primary citation as independently verified, updating the citationVerified flag and audit ledger.
   */
  export interface Params {
    readonly citationReference: ActionParam.PrimitiveType<'string'>;

    readonly citationVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a statute catalog entry's primary citation as independently verified, updating the citationVerified flag and audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatuteCitation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatuteCitation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a statute catalog entry's primary citation as independently verified, updating the citationVerified flag and audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citationReference
 * @param {ActionParam.PrimitiveType<"boolean">} citationVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"string">} statuteTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStatuteCitation extends ActionDefinition<verifyStatuteCitation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatuteCitation';
    description: "Marks a statute catalog entry's primary citation as independently verified, updating the citationVerified flag and audit ledger.";
    displayName: 'Verify Statute Citation';
    modifiedEntities: {
      StatuteCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatuteCitation.ParamsDefinition;
    rid: 'ri.action.verify-statute-citation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statute-citation';

    signatures: verifyStatuteCitation.Signatures;
  };
  apiName: 'verifyStatuteCitation';
  type: 'action';
  unsanitizedApiName: 'verify-statute-citation';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatuteCitation: verifyStatuteCitation = {
  apiName: 'verifyStatuteCitation',
  type: 'action',
  unsanitizedApiName: 'verify-statute-citation',
  osdkMetadata: $osdkMetadata,
};
