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

export namespace ByproductRecord {
  export type PropertyKeys =
    | 'byproductId'
    | 'byproductType'
    | 'collectionTimestamp'
    | 'createdAt'
    | 'dispositionStatus'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'qualityGrade'
    | 'quantityTonnes'
    | 'revenueEstimate'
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
     *   display name: 'ByproductId'
     */
    readonly byproductId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ByproductType'
     */
    readonly byproductType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionTimestamp'
     */
    readonly collectionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispositionStatus'
     */
    readonly dispositionStatus: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualityGrade'
     */
    readonly qualityGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityTonnes'
     */
    readonly quantityTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevenueEstimate'
     */
    readonly revenueEstimate: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ByproductRecord, ByproductRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ByproductRecord.Props = keyof ByproductRecord.Props,
  > = $Osdk.Instance<ByproductRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ByproductRecord.Props = keyof ByproductRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ByproductRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ByproductRecord';
  primaryKeyApiName: 'byproductId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ByproductRecord.ObjectSet;
    props: ByproductRecord.Props;
    linksType: ByproductRecord.Links;
    strictProps: ByproductRecord.StrictProps;
    requiredProps: 'byproductId';
    apiName: 'ByproductRecord';
    description: 'A record of a byproduct stream (tar, ammonia, sulfur, benzol) generated during a production run, with quality and disposition tracking.';
    displayName: 'Byproduct Record';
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
    primaryKeyApiName: 'byproductId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ByproductId'
       */
      byproductId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ByproductType'
       */
      byproductType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionTimestamp'
       */
      collectionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispositionStatus'
       */
      dispositionStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualityGrade'
       */
      qualityGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityTonnes'
       */
      quantityTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevenueEstimate'
       */
      revenueEstimate: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ByproductRecord';
    status: 'ACTIVE';
    titleProperty: 'byproductId';
    type: 'object';
    visibility: undefined;
  };
}

export const ByproductRecord = {
  type: 'object',
  apiName: 'ByproductRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'byproductId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ByproductRecord',
  },
} satisfies ByproductRecord & { internalDoNotUseMetadata: { rid: string } } as ByproductRecord;
