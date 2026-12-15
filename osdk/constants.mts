export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3153" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-315-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.flightoperationssupportdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3153" as const;
export const ONTOLOGY_DISPLAY_NAME = "Flight Operations Support & Dispatch" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ground-based pre-flight planning, administrative checklist logging, mechanical concern flagging, and ground-support coordination under ISCO-08 3153 scope." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/flight-operations-support-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PreFlightPlan": "planId",
  "ChecklistEntry": "entryId",
  "MechanicalConcern": "concernId",
  "GroundSupportCoordination": "coordinationId",
  "FlightOperationsGovernor": "governorId",
  "AuditLedgerRecord": "ledgerId"
} as const;
export const ACTION_BINDINGS = {
  "submit-pre-flight-plan": {
    "objectType": "PreFlightPlan",
    "primaryKey": "planId"
  },
  "log-checklist-entry": {
    "objectType": "ChecklistEntry",
    "primaryKey": "entryId"
  },
  "flag-mechanical-concern": {
    "objectType": "MechanicalConcern",
    "primaryKey": "concernId"
  },
  "governor-review-proposal": {
    "objectType": "FlightOperationsGovernor",
    "primaryKey": "governorId"
  },
  "confirm-ground-support": {
    "objectType": "GroundSupportCoordination",
    "primaryKey": "coordinationId"
  },
  "resolve-mechanical-concern": {
    "objectType": "MechanicalConcern",
    "primaryKey": "concernId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
