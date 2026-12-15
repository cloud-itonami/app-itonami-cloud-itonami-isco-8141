export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8141" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-814-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rubbercoordisco8141" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8141" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rubber Products Machine Operator Plant Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8141 rubber products machine operators, covering crew scheduling, logistics coordination, governor-gated actor decisions, and audit-ledger evidence for a plant scheduling and supp" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rubber-coord-isco-8141-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RubberCrewRecord": "entityId",
  "PlantScheduleSlot": "entityId",
  "LogisticsCoordinationTask": "entityId",
  "GovernorDecisionRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "RubberProductsMachine": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-schedule-slot": {
    "objectType": "RubberCrewRecord",
    "primaryKey": "entityId"
  },
  "escalate-logistics-task-for-approval": {
    "objectType": "LogisticsCoordinationTask",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecisionRecord",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "schedule-machine-maintenance": {
    "objectType": "RubberProductsMachine",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
