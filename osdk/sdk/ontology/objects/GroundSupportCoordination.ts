import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PreFlightPlan } from './PreFlightPlan.js';
import type { MechanicalConcern } from './MechanicalConcern.js';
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

export namespace GroundSupportCoordination {
  export type PropertyKeys =
    | 'concernId'
    | 'coordinationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'notes'
    | 'planId'
    | 'requestedBy'
    | 'scheduledWindow'
    | 'serviceType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly originatingConcern: $SingleLinkAccessor<MechanicalConcern>;
    readonly parentPlan: $SingleLinkAccessor<PreFlightPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoordinationId'
     */
    readonly coordinationId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Notes'
     */
    readonly notes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedBy'
     */
    readonly requestedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledWindow'
     */
    readonly scheduledWindow: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceType'
     */
    readonly serviceType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GroundSupportCoordination, GroundSupportCoordination.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroundSupportCoordination.Props = keyof GroundSupportCoordination.Props,
  > = $Osdk.Instance<GroundSupportCoordination, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroundSupportCoordination.Props = keyof GroundSupportCoordination.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GroundSupportCoordination extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GroundSupportCoordination';
  primaryKeyApiName: 'coordinationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GroundSupportCoordination.ObjectSet;
    props: GroundSupportCoordination.Props;
    linksType: GroundSupportCoordination.Links;
    strictProps: GroundSupportCoordination.StrictProps;
    requiredProps: 'coordinationId';
    apiName: 'GroundSupportCoordination';
    description: 'A coordination record linking ground-service requests (fueling, catering, baggage) to a specific flight operation.';
    displayName: 'Ground Support Coordination';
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
      originatingConcern: $ObjectMetadata.Link<MechanicalConcern, false>;
      parentPlan: $ObjectMetadata.Link<PreFlightPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coordinationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoordinationId'
       */
      coordinationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Notes'
       */
      notes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedBy'
       */
      requestedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledWindow'
       */
      scheduledWindow: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceType'
       */
      serviceType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GroundSupportCoordination';
    status: 'ACTIVE';
    titleProperty: 'coordinationId';
    type: 'object';
    visibility: undefined;
  };
}

export const GroundSupportCoordination = {
  type: 'object',
  apiName: 'GroundSupportCoordination',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coordinationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GroundSupportCoordination',
  },
} satisfies GroundSupportCoordination & { internalDoNotUseMetadata: { rid: string } } as GroundSupportCoordination;
