import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lao under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInvestmentLicenseApplication = defineObject({
  apiName: "InvestmentLicenseApplication",
  displayName: "Investment License Application",
  pluralDisplayName: "Investment License Applications",
  description: "A formal application filed with the One-stop Investment Service Office (OISO) for a Controlled Business List investment license under the Law on Investment Promotion (Amended, Reso",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    investmentCapitalUsd: dbl(),
    controlledBusinessListCategory: str(),
    submissionTimestamp: ts(),
    statutoryDeadlineWorkingDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnterpriseRegistrationRecord = defineObject({
  apiName: "EnterpriseRegistrationRecord",
  displayName: "Enterprise Registration Record",
  pluralDisplayName: "Enterprise Registration Records",
  description: "A business/enterprise registration filed with the Department of Enterprise Management (Ministry of Industry and Commerce), bundling Tax Identification Number issuance into the same",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enterpriseName: str(),
    taxIdentificationNumber: str(),
    registrationType: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCatalogEntry = defineObject({
  apiName: "StatuteCatalogEntry",
  displayName: "Statute Catalog Entry",
  pluralDisplayName: "Statute Catalog Entrys",
  description: "A governed catalog entry for a primary statute or regulation relevant to market-entry compliance in Laos, including citation verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteTitle: str(),
    citationReference: str(),
    citationVerified: bool(),
    effectiveDate: ts(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance pipeline, modeled from the phase.cljk state machine, tracking progression through statutory milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    completionTimestamp: ts(),
    governorPhaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactRecord = defineObject({
  apiName: "CultureFactRecord",
  displayName: "Culture Fact Record",
  pluralDisplayName: "Culture Fact Records",
  description: "A governed cultural or contextual fact about Laos relevant to market-entry compliance interpretation, sourced from the culture-tx.edn data catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factDescription: str(),
    relevanceCategory: str(),
    sourceReference: str(),
    isVerified: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryEntry = defineObject({
  apiName: "ComplianceRegistryEntry",
  displayName: "Compliance Registry Entry",
  pluralDisplayName: "Compliance Registry Entrys",
  description: "An entry in the market-entry compliance registry (modeled from registry.cljk) tracking the authoritative state of a registered compliance actor or entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryActorName: str(),
    registryStatus: str(),
    registrationDate: ts(),
    lastAuditTimestamp: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInvestmentLicenseForEnterprise = defineLink({
  apiName: "investmentLicenseForEnterprise",
  one: {
    object: objInvestmentLicenseApplication,
    metadata: {
      apiName: "enterpriseRegistration",
      displayName: "enterpriseRegistration",
      pluralDisplayName: "enterpriseRegistration",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnterpriseRegistrationRecord,
    metadata: {
      apiName: "licenseApplications",
      displayName: "licenseApplications",
      pluralDisplayName: "licenseApplications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteGovernsPhase = defineLink({
  apiName: "statuteGovernsPhase",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingStatute",
      displayName: "governingStatute",
      pluralDisplayName: "governingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureFactInformsPhase = defineLink({
  apiName: "cultureFactInformsPhase",
  one: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "informedPhases",
      displayName: "informedPhases",
      pluralDisplayName: "informedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "informingFact",
      displayName: "informingFact",
      pluralDisplayName: "informingFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryForEnterprise = defineLink({
  apiName: "registryEntryForEnterprise",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "enterpriseRegistration",
      displayName: "enterpriseRegistration",
      pluralDisplayName: "enterpriseRegistration",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnterpriseRegistrationRecord,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteCatalogsCultureFact = defineLink({
  apiName: "statuteCatalogsCultureFact",
  one: {
    object: objStatuteCatalogEntry,
    metadata: {
      apiName: "catalogedFacts",
      displayName: "catalogedFacts",
      pluralDisplayName: "catalogedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "catalogingStatute",
      displayName: "catalogingStatute",
      pluralDisplayName: "catalogingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileInvestmentLicenseApplication = defineCreateObjectAction({
  objectType: objInvestmentLicenseApplication,
  apiName: "file-investment-license-application",
  displayName: "File Investment License Application",
  description: "Creates a new investment license application record and initiates the OISO statutory 25-working-day processing track for Controlled Business List investments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    investmentCapitalUsd: reqDbl(),
    controlledBusinessListCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterEnterpriseWithTin = defineCreateObjectAction({
  objectType: objEnterpriseRegistrationRecord,
  apiName: "register-enterprise-with-tin",
  displayName: "Register Enterprise with TIN",
  description: "Registers a new enterprise with the Department of Enterprise Management, bundling Tax Identification Number issuance into the same certificate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    enterpriseName: reqStr(),
    taxIdentificationNumber: reqStr(),
    registrationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatuteCitation = defineCreateObjectAction({
  objectType: objStatuteCatalogEntry,
  apiName: "verify-statute-citation",
  displayName: "Verify Statute Citation",
  description: "Marks a statute catalog entry's primary citation as independently verified, updating the citationVerified flag and audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteTitle: reqStr(),
    citationReference: reqStr(),
    citationVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry phase from in-progress to completed, enforcing the governor phase contract and recording the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateComplianceRegistryStatus = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "update-compliance-registry-status",
  displayName: "Update Compliance Registry Status",
  description: "Updates the registry status of a compliance actor (active, suspended, revoked) and appends an entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryActorName: reqStr(),
    registryStatus: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
