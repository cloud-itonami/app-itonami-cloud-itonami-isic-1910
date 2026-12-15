import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRawMaterialIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ashContentPercent: {
      displayName: 'AshContentPercent';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tonnageReceived: {
      displayName: 'TonnageReceived';
      multiplicity: false;
      nullable: false;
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
    volatileMatterPercent: {
      displayName: 'VolatileMatterPercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Run quality verification checks on a raw material intake record against specification thresholds and mark verification status.
   */
  export interface Params {
    readonly ashContentPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly materialGrade: ActionParam.PrimitiveType<'string'>;

    readonly supplierName: ActionParam.PrimitiveType<'string'>;

    readonly tonnageReceived: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volatileMatterPercent?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run quality verification checks on a raw material intake record against specification thresholds and mark verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRawMaterialIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRawMaterialIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run quality verification checks on a raw material intake record against specification thresholds and mark verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [ashContentPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} materialGrade
 * @param {ActionParam.PrimitiveType<"string">} supplierName
 * @param {ActionParam.PrimitiveType<"double">} tonnageReceived
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [volatileMatterPercent]
 */
export interface verifyRawMaterialIntake extends ActionDefinition<verifyRawMaterialIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRawMaterialIntake';
    description: 'Run quality verification checks on a raw material intake record against specification thresholds and mark verification status.';
    displayName: 'Verify Raw Material Intake';
    modifiedEntities: {
      RawMaterialIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRawMaterialIntake.ParamsDefinition;
    rid: 'ri.action.verify-raw-material-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-raw-material-intake';

    signatures: verifyRawMaterialIntake.Signatures;
  };
  apiName: 'verifyRawMaterialIntake';
  type: 'action';
  unsanitizedApiName: 'verify-raw-material-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRawMaterialIntake: verifyRawMaterialIntake = {
  apiName: 'verifyRawMaterialIntake',
  type: 'action',
  unsanitizedApiName: 'verify-raw-material-intake',
  osdkMetadata: $osdkMetadata,
};
