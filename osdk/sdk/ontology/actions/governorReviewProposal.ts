import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governorReviewProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforcing: {
      displayName: 'IsEnforcing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewAt: {
      displayName: 'LastReviewAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalProposalsRejected: {
      displayName: 'TotalProposalsRejected';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalProposalsReviewed: {
      displayName: 'TotalProposalsReviewed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers the governor to review a submitted pre-flight plan and record the decision outcome in the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion: ActionParam.PrimitiveType<'string'>;

    readonly isEnforcing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalProposalsRejected?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalProposalsReviewed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the governor to review a submitted pre-flight plan and record the decision outcome in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governorReviewProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governorReviewProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the governor to review a submitted pre-flight plan and record the decision outcome in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorVersion
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforcing]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewAt
 * @param {ActionParam.PrimitiveType<"integer">} [totalProposalsRejected]
 * @param {ActionParam.PrimitiveType<"integer">} totalProposalsReviewed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governorReviewProposal extends ActionDefinition<governorReviewProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governorReviewProposal';
    description: 'Triggers the governor to review a submitted pre-flight plan and record the decision outcome in the audit ledger.';
    displayName: 'Governor Review Proposal';
    modifiedEntities: {
      FlightOperationsGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: governorReviewProposal.ParamsDefinition;
    rid: 'ri.action.governor-review-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'governor-review-proposal';

    signatures: governorReviewProposal.Signatures;
  };
  apiName: 'governorReviewProposal';
  type: 'action';
  unsanitizedApiName: 'governor-review-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const governorReviewProposal: governorReviewProposal = {
  apiName: 'governorReviewProposal',
  type: 'action',
  unsanitizedApiName: 'governor-review-proposal',
  osdkMetadata: $osdkMetadata,
};
