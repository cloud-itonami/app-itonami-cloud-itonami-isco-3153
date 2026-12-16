import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objPreFlightPlan = defineObject({
  apiName: "PreFlightPlan",
  displayName: "Pre-Flight Plan",
  pluralDisplayName: "Pre-Flight Plans",
  description: "A ground-based administrative planning record for a scheduled flight, covering route, fuel, and crew assignments.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    flightNumber: str(),
    departureAirport: str(),
    arrivalAirport: str(),
    scheduledDeparture: ts(),
    estimatedFuelKg: dbl(),
    crewCount: int(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChecklistEntry = defineObject({
  apiName: "ChecklistEntry",
  displayName: "Checklist Entry",
  pluralDisplayName: "Checklist Entrys",
  description: "An individual administrative checklist item logged during pre-flight or ground-support procedures.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    checklistType: str(),
    itemDescription: str(),
    completedAt: ts(),
    isVerified: bool(),
    loggedBy: str(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMechanicalConcern = defineObject({
  apiName: "MechanicalConcern",
  displayName: "Mechanical Concern",
  pluralDisplayName: "Mechanical Concerns",
  description: "A flagged observation about an aircraft's mechanical condition reported by ground personnel for maintenance review.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    aircraftRegistration: str(),
    concernDescription: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroundSupportCoordination = defineObject({
  apiName: "GroundSupportCoordination",
  displayName: "Ground Support Coordination",
  pluralDisplayName: "Ground Support Coordinations",
  description: "A coordination record linking ground-service requests (fueling, catering, baggage) to a specific flight operation.",
  primaryKeyPropertyApiName: "coordinationId",
  titlePropertyApiName: "coordinationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coordinationId: str(),
    serviceType: str(),
    requestedBy: str(),
    scheduledWindow: ts(),
    isConfirmed: bool(),
    notes: str(),
    planId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightOperationsGovernor = defineObject({
  apiName: "FlightOperationsGovernor",
  displayName: "Flight Operations Governor",
  pluralDisplayName: "Flight Operations Governors",
  description: "The independent governance entity that reviews and gates all support/dispatch proposals without exercising flight-control authority.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorVersion: str(),
    lastReviewAt: ts(),
    totalProposalsReviewed: int(),
    totalProposalsRejected: int(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit entry capturing a governance decision or state transition within the flight-operations support domain.",
  primaryKeyPropertyApiName: "ledgerId",
  titlePropertyApiName: "ledgerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    decisionOutcome: str(),
    rationale: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanHasChecklistEntries = defineLink({
  apiName: "planHasChecklistEntries",
  one: {
    object: objPreFlightPlan,
    metadata: {
      apiName: "checklistEntries",
      displayName: "checklistEntries",
      pluralDisplayName: "checklistEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChecklistEntry,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkPlanRequiresGroundSupport = defineLink({
  apiName: "planRequiresGroundSupport",
  one: {
    object: objPreFlightPlan,
    metadata: {
      apiName: "groundSupportRecords",
      displayName: "groundSupportRecords",
      pluralDisplayName: "groundSupportRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundSupportCoordination,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkGovernorReviewsPlan = defineLink({
  apiName: "governorReviewsPlan",
  one: {
    object: objFlightOperationsGovernor,
    metadata: {
      apiName: "reviewedPlans",
      displayName: "reviewedPlans",
      pluralDisplayName: "reviewedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPreFlightPlan,
    metadata: {
      apiName: "reviewingGovernor",
      displayName: "reviewingGovernor",
      pluralDisplayName: "reviewingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorLogsAudit = defineLink({
  apiName: "governorLogsAudit",
  one: {
    object: objFlightOperationsGovernor,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "loggingGovernor",
      displayName: "loggingGovernor",
      pluralDisplayName: "loggingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkConcernTriggersCoordination = defineLink({
  apiName: "concernTriggersCoordination",
  one: {
    object: objMechanicalConcern,
    metadata: {
      apiName: "coordinationRecords",
      displayName: "coordinationRecords",
      pluralDisplayName: "coordinationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroundSupportCoordination,
    metadata: {
      apiName: "originatingConcern",
      displayName: "originatingConcern",
      pluralDisplayName: "originatingConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const actionSubmitPreFlightPlan = defineCreateObjectAction({
  objectType: objPreFlightPlan,
  apiName: "submit-pre-flight-plan",
  displayName: "Submit Pre-Flight Plan",
  description: "Submits a draft pre-flight plan for governor review. Transitions planStatus from 'draft' to 'submitted'.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    flightNumber: reqStr(),
    departureAirport: reqStr(),
    arrivalAirport: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogChecklistEntry = defineCreateObjectAction({
  objectType: objChecklistEntry,
  apiName: "log-checklist-entry",
  displayName: "Log Checklist Entry",
  description: "Creates a new checklist entry associated with a pre-flight plan and records the logging actor and timestamp.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    checklistType: reqStr(),
    itemDescription: reqStr(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagMechanicalConcern = defineCreateObjectAction({
  objectType: objMechanicalConcern,
  apiName: "flag-mechanical-concern",
  displayName: "Flag Mechanical Concern",
  description: "Registers a new mechanical concern against an aircraft registration, assigning severity and reporting timestamp.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    aircraftRegistration: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorReviewProposal = defineCreateObjectAction({
  objectType: objFlightOperationsGovernor,
  apiName: "governor-review-proposal",
  displayName: "Governor Review Proposal",
  description: "Triggers the governor to review a submitted pre-flight plan and record the decision outcome in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorVersion: reqStr(),
    lastReviewAt: reqTs(),
    totalProposalsReviewed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmGroundSupport = defineCreateObjectAction({
  objectType: objGroundSupportCoordination,
  apiName: "confirm-ground-support",
  displayName: "Confirm Ground Support",
  description: "Marks a ground-support coordination record as confirmed by the service provider.",
  status: "active",
  parameterConfiguration: {
    coordinationId: reqStr(),
    serviceType: reqStr(),
    requestedBy: reqStr(),
    scheduledWindow: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveMechanicalConcern = defineCreateObjectAction({
  objectType: objMechanicalConcern,
  apiName: "resolve-mechanical-concern",
  displayName: "Resolve Mechanical Concern",
  description: "Marks a previously flagged mechanical concern as resolved after maintenance completion.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    aircraftRegistration: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
