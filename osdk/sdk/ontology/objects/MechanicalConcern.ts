import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GroundSupportCoordination } from './GroundSupportCoordination.js';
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

export namespace MechanicalConcern {
  export type PropertyKeys =
    | 'aircraftRegistration'
    | 'concernDescription'
    | 'concernId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResolved'
    | 'reportedAt'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coordinationRecords: GroundSupportCoordination.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AircraftRegistration'
     */
    readonly aircraftRegistration: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConcernDescription'
     */
    readonly concernDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'];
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
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportedAt'
     */
    readonly reportedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MechanicalConcern, MechanicalConcern.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MechanicalConcern.Props = keyof MechanicalConcern.Props,
  > = $Osdk.Instance<MechanicalConcern, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MechanicalConcern.Props = keyof MechanicalConcern.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MechanicalConcern extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MechanicalConcern';
  primaryKeyApiName: 'concernId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MechanicalConcern.ObjectSet;
    props: MechanicalConcern.Props;
    linksType: MechanicalConcern.Links;
    strictProps: MechanicalConcern.StrictProps;
    requiredProps: 'concernId';
    apiName: 'MechanicalConcern';
    description: "A flagged observation about an aircraft's mechanical condition reported by ground personnel for maintenance review.";
    displayName: 'Mechanical Concern';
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
      coordinationRecords: $ObjectMetadata.Link<GroundSupportCoordination, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'concernId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AircraftRegistration'
       */
      aircraftRegistration: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcernDescription'
       */
      concernDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportedAt'
       */
      reportedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MechanicalConcern';
    status: 'ACTIVE';
    titleProperty: 'concernId';
    type: 'object';
    visibility: undefined;
  };
}

export const MechanicalConcern = {
  type: 'object',
  apiName: 'MechanicalConcern',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'concernId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MechanicalConcern',
  },
} satisfies MechanicalConcern & { internalDoNotUseMetadata: { rid: string } } as MechanicalConcern;
