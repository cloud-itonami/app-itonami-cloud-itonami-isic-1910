import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeProductionRun {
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
   * Create a new production run proposal with scheduled parameters, linking to available raw material intake records.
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
     * Create a new production run proposal with scheduled parameters, linking to available raw material intake records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeProductionRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeProductionRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new production run proposal with scheduled parameters, linking to available raw material intake records.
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
export interface proposeProductionRun extends ActionDefinition<proposeProductionRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeProductionRun';
    description: 'Create a new production run proposal with scheduled parameters, linking to available raw material intake records.';
    displayName: 'Propose Production Run';
    modifiedEntities: {
      ProductionRun: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeProductionRun.ParamsDefinition;
    rid: 'ri.action.propose-production-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-production-run';

    signatures: proposeProductionRun.Signatures;
  };
  apiName: 'proposeProductionRun';
  type: 'action';
  unsanitizedApiName: 'propose-production-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeProductionRun: proposeProductionRun = {
  apiName: 'proposeProductionRun',
  type: 'action',
  unsanitizedApiName: 'propose-production-run',
  osdkMetadata: $osdkMetadata,
};
