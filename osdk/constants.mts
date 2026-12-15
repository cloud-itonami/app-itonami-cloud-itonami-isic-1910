export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1910" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-191-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cokeovenoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1910" as const;
export const ONTOLOGY_DISPLAY_NAME = "Coke Oven Products Manufacturing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 1910 coke-oven plant operations covering raw material intake, production-run scheduling, byproduct coordination, and emissions compliance with hard safety gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/coke-oven-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawMaterialIntake": "intakeId",
  "ProductionRun": "runId",
  "ByproductRecord": "byproductId",
  "EmissionsComplianceLog": "complianceLogId",
  "SafetyGate": "gateId",
  "OperatorIdentity": "operatorId"
} as const;
export const ACTION_BINDINGS = {
  "verify-raw-material-intake": {
    "objectType": "RawMaterialIntake",
    "primaryKey": "intakeId"
  },
  "propose-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "approve-production-run": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "log-emissions-measurement": {
    "objectType": "EmissionsComplianceLog",
    "primaryKey": "complianceLogId"
  },
  "escalate-emissions-violation": {
    "objectType": "EmissionsComplianceLog",
    "primaryKey": "complianceLogId"
  },
  "certify-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
