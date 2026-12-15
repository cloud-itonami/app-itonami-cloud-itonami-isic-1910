import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveProductionRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualCokeTonnage: {
      displayName: 'ActualCokeTonnage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    actualStartTime: {
      displayName: 'ActualStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    furnaceId: {
      displayName: 'FurnaceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    peakTemperatureCelsius: {
      displayName: 'PeakTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledStartTime: {
      displayName: 'ScheduledStartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetCokeTonnage: {
      displayName: 'TargetCokeTonnage';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Approve a proposed production run after all required safety gates are satisfied and human sign-off is recorded.
   */
  export interface Params {
    readonly actualCokeTonnage?: ActionParam.PrimitiveType<'double'> | null;

    readonly actualStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly furnaceId: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly peakTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetCokeTonnage?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a proposed production run after all required safety gates are satisfied and human sign-off is recorded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveProductionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveProductionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a proposed production run after all required safety gates are satisfied and human sign-off is recorded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualCokeTonnage]
 * @param {ActionParam.PrimitiveType<"timestamp">} actualStartTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} furnaceId
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"double">} [peakTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStartTime
 * @param {ActionParam.PrimitiveType<"double">} [targetCokeTonnage]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveProductionRun extends ActionDefinition<approveProductionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveProductionRun';
    description: 'Approve a proposed production run after all required safety gates are satisfied and human sign-off is recorded.';
    displayName: 'Approve Production Run';
    modifiedEntities: {
      ProductionRun: {
        created: true;
        modified: false;
      };
    };
    parameters: approveProductionRun.ParamsDefinition;
    rid: 'ri.action.approve-production-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-production-run';

    signatures: approveProductionRun.Signatures;
  };
  apiName: 'approveProductionRun';
  type: 'action';
  unsanitizedApiName: 'approve-production-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveProductionRun: approveProductionRun = {
  apiName: 'approveProductionRun',
  type: 'action',
  unsanitizedApiName: 'approve-production-run',
  osdkMetadata: $osdkMetadata,
};
