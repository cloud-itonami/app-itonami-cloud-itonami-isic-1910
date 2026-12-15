import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RawMaterialIntake } from './RawMaterialIntake.js';
import type { ByproductRecord } from './ByproductRecord.js';
import type { EmissionsComplianceLog } from './EmissionsComplianceLog.js';
import type { SafetyGate } from './SafetyGate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProductionRun {
  export type PropertyKeys =
    | 'actualCokeTonnage'
    | 'actualStartTime'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'furnaceId'
    | 'gateId'
    | 'governanceStatus'
    | 'intakeId'
    | 'peakTemperatureCelsius'
    | 'runId'
    | 'scheduledStartTime'
    | 'targetCokeTonnage'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly byproductRecords: ByproductRecord.ObjectSet;
    readonly complianceLogs: EmissionsComplianceLog.ObjectSet;
    readonly intakeRecords: $SingleLinkAccessor<RawMaterialIntake>;
    readonly requiredGate: $SingleLinkAccessor<SafetyGate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualCokeTonnage'
     */
    readonly actualCokeTonnage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActualStartTime'
     */
    readonly actualStartTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FurnaceId'
     */
    readonly furnaceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeakTemperatureCelsius'
     */
    readonly peakTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStartTime'
     */
    readonly scheduledStartTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCokeTonnage'
     */
    readonly targetCokeTonnage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionRun, ProductionRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionRun.Props = keyof ProductionRun.Props,
  > = $Osdk.Instance<ProductionRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionRun.Props = keyof ProductionRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionRun.ObjectSet;
    props: ProductionRun.Props;
    linksType: ProductionRun.Links;
    strictProps: ProductionRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'ProductionRun';
    description: 'A scheduled or in-progress coke-oven production run, tracking furnace charge, temperature profile, and output yield.';
    displayName: 'Production Run';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      byproductRecords: $ObjectMetadata.Link<ByproductRecord, true>;
      complianceLogs: $ObjectMetadata.Link<EmissionsComplianceLog, true>;
      intakeRecords: $ObjectMetadata.Link<RawMaterialIntake, false>;
      requiredGate: $ObjectMetadata.Link<SafetyGate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualCokeTonnage'
       */
      actualCokeTonnage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActualStartTime'
       */
      actualStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FurnaceId'
       */
      furnaceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeakTemperatureCelsius'
       */
      peakTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStartTime'
       */
      scheduledStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCokeTonnage'
       */
      targetCokeTonnage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionRun';
    status: 'ACTIVE';
    titleProperty: 'runId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionRun = {
  type: 'object',
  apiName: 'ProductionRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionRun',
  },
} satisfies ProductionRun & { internalDoNotUseMetadata: { rid: string } } as ProductionRun;
