import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileInvestmentLicenseApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    controlledBusinessListCategory: {
      displayName: 'ControlledBusinessListCategory';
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
    investmentCapitalUsd: {
      displayName: 'InvestmentCapitalUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    statutoryDeadlineWorkingDays: {
      displayName: 'StatutoryDeadlineWorkingDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
   * Creates a new investment license application record and initiates the OISO statutory 25-working-day processing track for Controlled Business List investments.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly controlledBusinessListCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investmentCapitalUsd: ActionParam.PrimitiveType<'double'>;

    readonly statutoryDeadlineWorkingDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new investment license application record and initiates the OISO statutory 25-working-day processing track for Controlled Business List investments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileInvestmentLicenseApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileInvestmentLicenseApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new investment license application record and initiates the OISO statutory 25-working-day processing track for Controlled Business List investments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"string">} controlledBusinessListCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} investmentCapitalUsd
 * @param {ActionParam.PrimitiveType<"integer">} [statutoryDeadlineWorkingDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileInvestmentLicenseApplication extends ActionDefinition<fileInvestmentLicenseApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileInvestmentLicenseApplication';
    description: 'Creates a new investment license application record and initiates the OISO statutory 25-working-day processing track for Controlled Business List investments.';
    displayName: 'File Investment License Application';
    modifiedEntities: {
      InvestmentLicenseApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: fileInvestmentLicenseApplication.ParamsDefinition;
    rid: 'ri.action.file-investment-license-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-investment-license-application';

    signatures: fileInvestmentLicenseApplication.Signatures;
  };
  apiName: 'fileInvestmentLicenseApplication';
  type: 'action';
  unsanitizedApiName: 'file-investment-license-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileInvestmentLicenseApplication: fileInvestmentLicenseApplication = {
  apiName: 'fileInvestmentLicenseApplication',
  type: 'action',
  unsanitizedApiName: 'file-investment-license-application',
  osdkMetadata: $osdkMetadata,
};
