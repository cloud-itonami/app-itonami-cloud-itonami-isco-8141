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

export const objRubberCrewRecord = defineObject({
  apiName: "RubberCrewRecord",
  displayName: "Rubber Products Machine Operator Crew Record",
  pluralDisplayName: "Rubber Products Machine Operator Crew Records",
  description: "A crew of rubber products machine operators (ISCO-08 8141) with assigned shifts, certifications, and operating history on the plant floor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    iscoCode: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    certificationLevel: int(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantScheduleSlot = defineObject({
  apiName: "PlantScheduleSlot",
  displayName: "Plant Schedule Slot",
  pluralDisplayName: "Plant Schedule Slots",
  description: "A time-bounded slot on the rubber products plant schedule assigning a crew to a production line or machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    slotLabel: str(),
    machineId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    productionVolume: dbl(),
    slotStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsCoordinationTask = defineObject({
  apiName: "LogisticsCoordinationTask",
  displayName: "Logistics Coordination Task",
  pluralDisplayName: "Logistics Coordination Tasks",
  description: "A supply-chain coordination task linking raw material delivery or finished-goods dispatch to a plant schedule slot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    originFacility: str(),
    destinationFacility: str(),
    estimatedDuration: int(),
    priorityLevel: int(),
    taskCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionRecord = defineObject({
  apiName: "GovernorDecisionRecord",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable record of a RubberCoordGovernor decision on a scheduling or coordination action, including approval or escalation outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    governorPolicyVersion: str(),
    escalationRequired: bool(),
    decisionRationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit entry recording state transitions in the rubbercoord actor pipeline (intake, advise, govern, decide, commit).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    entryTimestamp: ts(),
    actorNodeId: str(),
    okFlag: bool(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRubberProductsMachine = defineObject({
  apiName: "RubberProductsMachine",
  displayName: "Rubber Products Machine",
  pluralDisplayName: "Rubber Products Machines",
  description: "A physical rubber products machine on the plant floor that can be scheduled, monitored, and coordinated by the scheduling robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    machineLabel: str(),
    machineType: str(),
    operatingHours: dbl(),
    maintenanceDue: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToScheduleSlot = defineLink({
  apiName: "crewAssignedToScheduleSlot",
  one: {
    object: objRubberCrewRecord,
    metadata: {
      apiName: "assignedSlots",
      displayName: "assignedSlots",
      pluralDisplayName: "assignedSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantScheduleSlot,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleSlotRequiresLogisticsTask = defineLink({
  apiName: "scheduleSlotRequiresLogisticsTask",
  one: {
    object: objPlantScheduleSlot,
    metadata: {
      apiName: "requiredTasks",
      displayName: "requiredTasks",
      pluralDisplayName: "requiredTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsCoordinationTask,
    metadata: {
      apiName: "supportingSlots",
      displayName: "supportingSlots",
      pluralDisplayName: "supportingSlots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionGovernsScheduleSlot = defineLink({
  apiName: "governorDecisionGovernsScheduleSlot",
  one: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "governedSlots",
      displayName: "governedSlots",
      pluralDisplayName: "governedSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantScheduleSlot,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsGovernorDecision = defineLink({
  apiName: "auditEntryRecordsGovernorDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecisionRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMachineHostsScheduleSlot = defineLink({
  apiName: "machineHostsScheduleSlot",
  one: {
    object: objRubberProductsMachine,
    metadata: {
      apiName: "hostedSlots",
      displayName: "hostedSlots",
      pluralDisplayName: "hostedSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantScheduleSlot,
    metadata: {
      apiName: "hostingMachines",
      displayName: "hostingMachines",
      pluralDisplayName: "hostingMachines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToScheduleSlot = defineCreateObjectAction({
  objectType: objRubberCrewRecord,
  apiName: "assign-crew-to-schedule-slot",
  displayName: "Assign Crew to Schedule Slot",
  description: "Assigns a rubber products machine operator crew to a plant schedule slot, triggering governor review before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    iscoCode: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateLogisticsTaskForApproval = defineCreateObjectAction({
  objectType: objLogisticsCoordinationTask,
  apiName: "escalate-logistics-task-for-approval",
  displayName: "Escalate Logistics Task for Approval",
  description: "Flags a logistics coordination task for human-in-the-loop approval when the governor determines escalation is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    originFacility: reqStr(),
    destinationFacility: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionRecord,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends a new immutable governor decision record for a scheduling or coordination action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    governorPolicyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Writes a new append-only audit entry capturing a state transition in the rubbercoord actor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    entryTimestamp: reqTs(),
    actorNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMachineMaintenance = defineCreateObjectAction({
  objectType: objRubberProductsMachine,
  apiName: "schedule-machine-maintenance",
  displayName: "Schedule Machine Maintenance",
  description: "Sets or updates the next maintenance timestamp for a rubber products machine and flags it for crew assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    machineLabel: reqStr(),
    machineType: reqStr(),
    operatingHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
