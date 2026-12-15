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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1910 under ADR-2608130100 and ADR-0093.",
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

export const objRawMaterialIntake = defineObject({
  apiName: "RawMaterialIntake",
  displayName: "Raw Material Intake Record",
  pluralDisplayName: "Raw Material Intake Records",
  description: "A verified intake record for coal or other raw materials entering the coke-oven plant, including quality assay results and supplier provenance.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    supplierName: str(),
    materialGrade: str(),
    tonnageReceived: dbl(),
    ashContentPercent: dbl(),
    volatileMatterPercent: dbl(),
    intakeTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRun = defineObject({
  apiName: "ProductionRun",
  displayName: "Production Run",
  pluralDisplayName: "Production Runs",
  description: "A scheduled or in-progress coke-oven production run, tracking furnace charge, temperature profile, and output yield.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    furnaceId: str(),
    scheduledStartTime: ts(),
    actualStartTime: ts(),
    targetCokeTonnage: dbl(),
    actualCokeTonnage: dbl(),
    peakTemperatureCelsius: dbl(),
    intakeId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objByproductRecord = defineObject({
  apiName: "ByproductRecord",
  displayName: "Byproduct Record",
  pluralDisplayName: "Byproduct Records",
  description: "A record of a byproduct stream (tar, ammonia, sulfur, benzol) generated during a production run, with quality and disposition tracking.",
  primaryKeyPropertyApiName: "byproductId",
  titlePropertyApiName: "byproductId",
  implementsInterfaces: interfaceMapping,
  properties: {
    byproductId: str(),
    byproductType: str(),
    quantityTonnes: dbl(),
    qualityGrade: str(),
    dispositionStatus: str(),
    revenueEstimate: dbl(),
    collectionTimestamp: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmissionsComplianceLog = defineObject({
  apiName: "EmissionsComplianceLog",
  displayName: "Emissions Compliance Log",
  pluralDisplayName: "Emissions Compliance Logs",
  description: "An emissions measurement and compliance record for a production run, tracking regulated pollutants against permit thresholds.",
  primaryKeyPropertyApiName: "complianceLogId",
  titlePropertyApiName: "complianceLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceLogId: str(),
    pollutantType: str(),
    measuredConcentration: dbl(),
    permitThreshold: dbl(),
    exceedanceFlag: bool(),
    measurementTimestamp: ts(),
    reportingStatus: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGate = defineObject({
  apiName: "SafetyGate",
  displayName: "Safety Gate",
  pluralDisplayName: "Safety Gates",
  description: "A hard safety gate that must be satisfied before a high-stakes operation (furnace control, emissions reporting) can proceed.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    requiredApproverRole: str(),
    automatedApprovalAllowed: bool(),
    lastApprovalTimestamp: ts(),
    approvalStatus: str(),
    escalationLevel: int(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "An identity record for a plant operator or shift supervisor with role-based permissions and certification status.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    role: str(),
    certificationExpiry: ts(),
    activeStatus: bool(),
    lastLoginTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeFeedsProductionRun = defineLink({
  apiName: "intakeFeedsProductionRun",
  one: {
    object: objRawMaterialIntake,
    metadata: {
      apiName: "productionRuns",
      displayName: "productionRuns",
      pluralDisplayName: "productionRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkRunGeneratesByproduct = defineLink({
  apiName: "runGeneratesByproduct",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "byproductRecords",
      displayName: "byproductRecords",
      pluralDisplayName: "byproductRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objByproductRecord,
    metadata: {
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunEmitsComplianceLog = defineLink({
  apiName: "runEmitsComplianceLog",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "complianceLogs",
      displayName: "complianceLogs",
      pluralDisplayName: "complianceLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmissionsComplianceLog,
    metadata: {
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkGateGatesProductionRun = defineLink({
  apiName: "gateGatesProductionRun",
  one: {
    object: objSafetyGate,
    metadata: {
      apiName: "gatedRuns",
      displayName: "gatedRuns",
      pluralDisplayName: "gatedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "requiredGate",
      displayName: "requiredGate",
      pluralDisplayName: "requiredGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkOperatorApprovesGate = defineLink({
  apiName: "operatorApprovesGate",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "approvedGates",
      displayName: "approvedGates",
      pluralDisplayName: "approvedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGate,
    metadata: {
      apiName: "approvingOperator",
      displayName: "approvingOperator",
      pluralDisplayName: "approvingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const actionVerifyRawMaterialIntake = defineCreateObjectAction({
  objectType: objRawMaterialIntake,
  apiName: "verify-raw-material-intake",
  displayName: "Verify Raw Material Intake",
  description: "Run quality verification checks on a raw material intake record against specification thresholds and mark verification status.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    supplierName: reqStr(),
    materialGrade: reqStr(),
    tonnageReceived: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeProductionRun = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "propose-production-run",
  displayName: "Propose Production Run",
  description: "Create a new production run proposal with scheduled parameters, linking to available raw material intake records.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    furnaceId: reqStr(),
    scheduledStartTime: reqTs(),
    actualStartTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveProductionRun = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "approve-production-run",
  displayName: "Approve Production Run",
  description: "Approve a proposed production run after all required safety gates are satisfied and human sign-off is recorded.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    furnaceId: reqStr(),
    scheduledStartTime: reqTs(),
    actualStartTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogEmissionsMeasurement = defineCreateObjectAction({
  objectType: objEmissionsComplianceLog,
  apiName: "log-emissions-measurement",
  displayName: "Log Emissions Measurement",
  description: "Record an emissions measurement against permit thresholds and automatically flag exceedances for escalation.",
  status: "active",
  parameterConfiguration: {
    complianceLogId: reqStr(),
    pollutantType: reqStr(),
    measuredConcentration: reqDbl(),
    permitThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateEmissionsViolation = defineCreateObjectAction({
  objectType: objEmissionsComplianceLog,
  apiName: "escalate-emissions-violation",
  displayName: "Escalate Emissions Violation",
  description: "Escalate a flagged emissions exceedance to regulatory reporting and notify the plant manager.",
  status: "active",
  parameterConfiguration: {
    complianceLogId: reqStr(),
    pollutantType: reqStr(),
    measuredConcentration: reqDbl(),
    permitThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "certify-operator-identity",
  displayName: "Certify Operator Identity",
  description: "Update an operator's certification status and expiry date following a safety training completion.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    displayName: reqStr(),
    role: reqStr(),
    certificationExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
