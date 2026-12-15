export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lao" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.laosmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lao" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lao Market-Entry & Statute Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Laos public-sector market-entry compliance covering investment licensing, enterprise registration, statute catalogs, and the OISO administrative track under the Law on Investment" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/laos-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InvestmentLicenseApplication": "entityId",
  "EnterpriseRegistrationRecord": "entityId",
  "StatuteCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "CultureFactRecord": "entityId",
  "ComplianceRegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-investment-license-application": {
    "objectType": "InvestmentLicenseApplication",
    "primaryKey": "entityId"
  },
  "register-enterprise-with-tin": {
    "objectType": "EnterpriseRegistrationRecord",
    "primaryKey": "entityId"
  },
  "verify-statute-citation": {
    "objectType": "StatuteCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "update-compliance-registry-status": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
