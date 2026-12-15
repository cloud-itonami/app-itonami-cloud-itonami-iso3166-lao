import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateComplianceRegistryStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryActorName: {
      displayName: 'RegistryActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryStatus: {
      displayName: 'RegistryStatus';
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
   * Updates the registry status of a compliance actor (active, suspended, revoked) and appends an entry to the audit ledger.
   */
  export interface Params {
    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastAuditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryActorName: ActionParam.PrimitiveType<'string'>;

    readonly registryStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the registry status of a compliance actor (active, suspended, revoked) and appends an entry to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateComplianceRegistryStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateComplianceRegistryStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the registry status of a compliance actor (active, suspended, revoked) and appends an entry to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAuditTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registryActorName
 * @param {ActionParam.PrimitiveType<"string">} registryStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateComplianceRegistryStatus extends ActionDefinition<updateComplianceRegistryStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateComplianceRegistryStatus';
    description: 'Updates the registry status of a compliance actor (active, suspended, revoked) and appends an entry to the audit ledger.';
    displayName: 'Update Compliance Registry Status';
    modifiedEntities: {
      ComplianceRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateComplianceRegistryStatus.ParamsDefinition;
    rid: 'ri.action.update-compliance-registry-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-compliance-registry-status';

    signatures: updateComplianceRegistryStatus.Signatures;
  };
  apiName: 'updateComplianceRegistryStatus';
  type: 'action';
  unsanitizedApiName: 'update-compliance-registry-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateComplianceRegistryStatus: updateComplianceRegistryStatus = {
  apiName: 'updateComplianceRegistryStatus',
  type: 'action',
  unsanitizedApiName: 'update-compliance-registry-status',
  osdkMetadata: $osdkMetadata,
};
