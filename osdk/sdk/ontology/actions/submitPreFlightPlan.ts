import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPreFlightPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalAirport: {
      displayName: 'ArrivalAirport';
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
    crewCount: {
      displayName: 'CrewCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    departureAirport: {
      displayName: 'DepartureAirport';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedFuelKg: {
      displayName: 'EstimatedFuelKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flightNumber: {
      displayName: 'FlightNumber';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDeparture: {
      displayName: 'ScheduledDeparture';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submits a draft pre-flight plan for governor review. Transitions planStatus from 'draft' to 'submitted'.
   */
  export interface Params {
    readonly arrivalAirport: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly departureAirport: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedFuelKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDeparture?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a draft pre-flight plan for governor review. Transitions planStatus from 'draft' to 'submitted'.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPreFlightPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPreFlightPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a draft pre-flight plan for governor review. Transitions planStatus from 'draft' to 'submitted'.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrivalAirport
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crewCount]
 * @param {ActionParam.PrimitiveType<"string">} departureAirport
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedFuelKg]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDeparture]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitPreFlightPlan extends ActionDefinition<submitPreFlightPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPreFlightPlan';
    description: "Submits a draft pre-flight plan for governor review. Transitions planStatus from 'draft' to 'submitted'.";
    displayName: 'Submit Pre-Flight Plan';
    modifiedEntities: {
      PreFlightPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPreFlightPlan.ParamsDefinition;
    rid: 'ri.action.submit-pre-flight-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-pre-flight-plan';

    signatures: submitPreFlightPlan.Signatures;
  };
  apiName: 'submitPreFlightPlan';
  type: 'action';
  unsanitizedApiName: 'submit-pre-flight-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPreFlightPlan: submitPreFlightPlan = {
  apiName: 'submitPreFlightPlan',
  type: 'action',
  unsanitizedApiName: 'submit-pre-flight-plan',
  osdkMetadata: $osdkMetadata,
};
