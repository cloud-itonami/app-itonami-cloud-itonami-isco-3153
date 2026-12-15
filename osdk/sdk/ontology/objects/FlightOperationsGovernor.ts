import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PreFlightPlan } from './PreFlightPlan.js';
import type { AuditLedgerRecord } from './AuditLedgerRecord.js';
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

export namespace FlightOperationsGovernor {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorId'
    | 'governorVersion'
    | 'isEnforcing'
    | 'lastReviewAt'
    | 'totalProposalsRejected'
    | 'totalProposalsReviewed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditRecords: AuditLedgerRecord.ObjectSet;
    readonly reviewedPlans: PreFlightPlan.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernorVersion'
     */
    readonly governorVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnforcing'
     */
    readonly isEnforcing: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewAt'
     */
    readonly lastReviewAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalProposalsRejected'
     */
    readonly totalProposalsRejected: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalProposalsReviewed'
     */
    readonly totalProposalsReviewed: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlightOperationsGovernor, FlightOperationsGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightOperationsGovernor.Props = keyof FlightOperationsGovernor.Props,
  > = $Osdk.Instance<FlightOperationsGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightOperationsGovernor.Props = keyof FlightOperationsGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlightOperationsGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlightOperationsGovernor';
  primaryKeyApiName: 'governorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlightOperationsGovernor.ObjectSet;
    props: FlightOperationsGovernor.Props;
    linksType: FlightOperationsGovernor.Links;
    strictProps: FlightOperationsGovernor.StrictProps;
    requiredProps: 'governorId';
    apiName: 'FlightOperationsGovernor';
    description: 'The independent governance entity that reviews and gates all support/dispatch proposals without exercising flight-control authority.';
    displayName: 'Flight Operations Governor';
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
      auditRecords: $ObjectMetadata.Link<AuditLedgerRecord, true>;
      reviewedPlans: $ObjectMetadata.Link<PreFlightPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governorId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorVersion'
       */
      governorVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnforcing'
       */
      isEnforcing: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewAt'
       */
      lastReviewAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalProposalsRejected'
       */
      totalProposalsRejected: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalProposalsReviewed'
       */
      totalProposalsReviewed: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FlightOperationsGovernor';
    status: 'ACTIVE';
    titleProperty: 'governorId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlightOperationsGovernor = {
  type: 'object',
  apiName: 'FlightOperationsGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlightOperationsGovernor',
  },
} satisfies FlightOperationsGovernor & { internalDoNotUseMetadata: { rid: string } } as FlightOperationsGovernor;
