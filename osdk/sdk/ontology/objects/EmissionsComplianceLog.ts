import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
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

export namespace EmissionsComplianceLog {
  export type PropertyKeys =
    | 'complianceLogId'
    | 'createdAt'
    | 'egressPermitted'
    | 'exceedanceFlag'
    | 'executionMode'
    | 'governanceStatus'
    | 'measuredConcentration'
    | 'measurementTimestamp'
    | 'permitThreshold'
    | 'pollutantType'
    | 'reportingStatus'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceRun: $SingleLinkAccessor<ProductionRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceLogId'
     */
    readonly complianceLogId: $PropType['string'];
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
     *   display name: 'ExceedanceFlag'
     */
    readonly exceedanceFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredConcentration'
     */
    readonly measuredConcentration: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementTimestamp'
     */
    readonly measurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitThreshold'
     */
    readonly permitThreshold: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PollutantType'
     */
    readonly pollutantType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportingStatus'
     */
    readonly reportingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmissionsComplianceLog, EmissionsComplianceLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmissionsComplianceLog.Props = keyof EmissionsComplianceLog.Props,
  > = $Osdk.Instance<EmissionsComplianceLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmissionsComplianceLog.Props = keyof EmissionsComplianceLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmissionsComplianceLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmissionsComplianceLog';
  primaryKeyApiName: 'complianceLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmissionsComplianceLog.ObjectSet;
    props: EmissionsComplianceLog.Props;
    linksType: EmissionsComplianceLog.Links;
    strictProps: EmissionsComplianceLog.StrictProps;
    requiredProps: 'complianceLogId';
    apiName: 'EmissionsComplianceLog';
    description: 'An emissions measurement and compliance record for a production run, tracking regulated pollutants against permit thresholds.';
    displayName: 'Emissions Compliance Log';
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
      sourceRun: $ObjectMetadata.Link<ProductionRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceLogId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceLogId'
       */
      complianceLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExceedanceFlag'
       */
      exceedanceFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredConcentration'
       */
      measuredConcentration: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementTimestamp'
       */
      measurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitThreshold'
       */
      permitThreshold: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PollutantType'
       */
      pollutantType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportingStatus'
       */
      reportingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmissionsComplianceLog';
    status: 'ACTIVE';
    titleProperty: 'complianceLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmissionsComplianceLog = {
  type: 'object',
  apiName: 'EmissionsComplianceLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmissionsComplianceLog',
  },
} satisfies EmissionsComplianceLog & { internalDoNotUseMetadata: { rid: string } } as EmissionsComplianceLog;
