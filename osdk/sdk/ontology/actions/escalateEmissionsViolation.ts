import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateEmissionsViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceLogId: {
      displayName: 'ComplianceLogId';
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
    exceedanceFlag: {
      displayName: 'ExceedanceFlag';
      multiplicity: false;
      nullable: true;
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
    measuredConcentration: {
      displayName: 'MeasuredConcentration';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    permitThreshold: {
      displayName: 'PermitThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pollutantType: {
      displayName: 'PollutantType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingStatus: {
      displayName: 'ReportingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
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
   * Escalate a flagged emissions exceedance to regulatory reporting and notify the plant manager.
   */
  export interface Params {
    readonly complianceLogId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exceedanceFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredConcentration: ActionParam.PrimitiveType<'double'>;

    readonly measurementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly permitThreshold: ActionParam.PrimitiveType<'double'>;

    readonly pollutantType: ActionParam.PrimitiveType<'string'>;

    readonly reportingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a flagged emissions exceedance to regulatory reporting and notify the plant manager.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateEmissionsViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateEmissionsViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a flagged emissions exceedance to regulatory reporting and notify the plant manager.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} complianceLogId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [exceedanceFlag]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredConcentration
 * @param {ActionParam.PrimitiveType<"timestamp">} [measurementTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} permitThreshold
 * @param {ActionParam.PrimitiveType<"string">} pollutantType
 * @param {ActionParam.PrimitiveType<"string">} [reportingStatus]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateEmissionsViolation extends ActionDefinition<escalateEmissionsViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateEmissionsViolation';
    description: 'Escalate a flagged emissions exceedance to regulatory reporting and notify the plant manager.';
    displayName: 'Escalate Emissions Violation';
    modifiedEntities: {
      EmissionsComplianceLog: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateEmissionsViolation.ParamsDefinition;
    rid: 'ri.action.escalate-emissions-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-emissions-violation';

    signatures: escalateEmissionsViolation.Signatures;
  };
  apiName: 'escalateEmissionsViolation';
  type: 'action';
  unsanitizedApiName: 'escalate-emissions-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateEmissionsViolation: escalateEmissionsViolation = {
  apiName: 'escalateEmissionsViolation',
  type: 'action',
  unsanitizedApiName: 'escalate-emissions-violation',
  osdkMetadata: $osdkMetadata,
};
