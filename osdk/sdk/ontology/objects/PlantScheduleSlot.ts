import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RubberCrewRecord } from './RubberCrewRecord.js';
import type { LogisticsCoordinationTask } from './LogisticsCoordinationTask.js';
import type { GovernorDecisionRecord } from './GovernorDecisionRecord.js';
import type { RubberProductsMachine } from './RubberProductsMachine.js';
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

export namespace PlantScheduleSlot {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'machineId'
    | 'productionVolume'
    | 'scheduledEnd'
    | 'scheduledStart'
    | 'slotLabel'
    | 'slotStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrews: $SingleLinkAccessor<RubberCrewRecord>;
    readonly governingDecisions: $SingleLinkAccessor<GovernorDecisionRecord>;
    readonly hostingMachines: $SingleLinkAccessor<RubberProductsMachine>;
    readonly requiredTasks: LogisticsCoordinationTask.ObjectSet;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionVolume'
     */
    readonly productionVolume: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEnd'
     */
    readonly scheduledEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotLabel'
     */
    readonly slotLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SlotStatus'
     */
    readonly slotStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PlantScheduleSlot, PlantScheduleSlot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantScheduleSlot.Props = keyof PlantScheduleSlot.Props,
  > = $Osdk.Instance<PlantScheduleSlot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantScheduleSlot.Props = keyof PlantScheduleSlot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlantScheduleSlot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlantScheduleSlot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlantScheduleSlot.ObjectSet;
    props: PlantScheduleSlot.Props;
    linksType: PlantScheduleSlot.Links;
    strictProps: PlantScheduleSlot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PlantScheduleSlot';
    description: 'A time-bounded slot on the rubber products plant schedule assigning a crew to a production line or machine.';
    displayName: 'Plant Schedule Slot';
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
      assignedCrews: $ObjectMetadata.Link<RubberCrewRecord, false>;
      governingDecisions: $ObjectMetadata.Link<GovernorDecisionRecord, false>;
      hostingMachines: $ObjectMetadata.Link<RubberProductsMachine, false>;
      requiredTasks: $ObjectMetadata.Link<LogisticsCoordinationTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionVolume'
       */
      productionVolume: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEnd'
       */
      scheduledEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotLabel'
       */
      slotLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SlotStatus'
       */
      slotStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PlantScheduleSlot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlantScheduleSlot = {
  type: 'object',
  apiName: 'PlantScheduleSlot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlantScheduleSlot',
  },
} satisfies PlantScheduleSlot & { internalDoNotUseMetadata: { rid: string } } as PlantScheduleSlot;
