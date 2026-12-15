import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmGroundSupport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coordinationId: {
      displayName: 'CoordinationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedBy: {
      displayName: 'RequestedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledWindow: {
      displayName: 'ScheduledWindow';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    serviceType: {
      displayName: 'ServiceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a ground-support coordination record as confirmed by the service provider.
   */
  export interface Params {
    readonly concernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coordinationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedBy: ActionParam.PrimitiveType<'string'>;

    readonly scheduledWindow: ActionParam.PrimitiveType<'timestamp'>;

    readonly serviceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a ground-support coordination record as confirmed by the service provider.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmGroundSupport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmGroundSupport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a ground-support coordination record as confirmed by the service provider.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [concernId]
 * @param {ActionParam.PrimitiveType<"string">} coordinationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} requestedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledWindow
 * @param {ActionParam.PrimitiveType<"string">} serviceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmGroundSupport extends ActionDefinition<confirmGroundSupport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmGroundSupport';
    description: 'Marks a ground-support coordination record as confirmed by the service provider.';
    displayName: 'Confirm Ground Support';
    modifiedEntities: {
      GroundSupportCoordination: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmGroundSupport.ParamsDefinition;
    rid: 'ri.action.confirm-ground-support';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-ground-support';

    signatures: confirmGroundSupport.Signatures;
  };
  apiName: 'confirmGroundSupport';
  type: 'action';
  unsanitizedApiName: 'confirm-ground-support';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmGroundSupport: confirmGroundSupport = {
  apiName: 'confirmGroundSupport',
  type: 'action',
  unsanitizedApiName: 'confirm-ground-support',
  osdkMetadata: $osdkMetadata,
};
