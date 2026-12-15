import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
import type { OperatorIdentity } from './OperatorIdentity.js';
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

export namespace SafetyGate {
  export type PropertyKeys =
    | 'approvalStatus'
    | 'automatedApprovalAllowed'
    | 'createdAt'
    | 'egressPermitted'
    | 'escalationLevel'
    | 'executionMode'
    | 'gateId'
    | 'gateName'
    | 'governanceStatus'
    | 'lastApprovalTimestamp'
    | 'operatorId'
    | 'requiredApproverRole'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvingOperator: $SingleLinkAccessor<OperatorIdentity>;
    readonly gatedRuns: ProductionRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalStatus'
     */
    readonly approvalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AutomatedApprovalAllowed'
     */
    readonly automatedApprovalAllowed: $PropType['boolean'] | undefined;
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
     *   display name: 'EscalationLevel'
     */
    readonly escalationLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GateName'
     */
    readonly gateName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastApprovalTimestamp'
     */
    readonly lastApprovalTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredApproverRole'
     */
    readonly requiredApproverRole: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafetyGate, SafetyGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyGate.Props = keyof SafetyGate.Props,
  > = $Osdk.Instance<SafetyGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyGate.Props = keyof SafetyGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyGate.ObjectSet;
    props: SafetyGate.Props;
    linksType: SafetyGate.Links;
    strictProps: SafetyGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'SafetyGate';
    description: 'A hard safety gate that must be satisfied before a high-stakes operation (furnace control, emissions reporting) can proceed.';
    displayName: 'Safety Gate';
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
      approvingOperator: $ObjectMetadata.Link<OperatorIdentity, false>;
      gatedRuns: $ObjectMetadata.Link<ProductionRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalStatus'
       */
      approvalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AutomatedApprovalAllowed'
       */
      automatedApprovalAllowed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EscalationLevel'
       */
      escalationLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateName'
       */
      gateName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastApprovalTimestamp'
       */
      lastApprovalTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredApproverRole'
       */
      requiredApproverRole: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SafetyGate';
    status: 'ACTIVE';
    titleProperty: 'gateId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyGate = {
  type: 'object',
  apiName: 'SafetyGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyGate',
  },
} satisfies SafetyGate & { internalDoNotUseMetadata: { rid: string } } as SafetyGate;
