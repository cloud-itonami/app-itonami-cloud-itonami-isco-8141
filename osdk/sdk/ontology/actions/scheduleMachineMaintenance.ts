import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleMachineMaintenance {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    machineLabel: {
      displayName: 'MachineLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    machineType: {
      displayName: 'MachineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceDue: {
      displayName: 'MaintenanceDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Sets or updates the next maintenance timestamp for a rubber products machine and flags it for crew assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly machineLabel: ActionParam.PrimitiveType<'string'>;

    readonly machineType: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets or updates the next maintenance timestamp for a rubber products machine and flags it for crew assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleMachineMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleMachineMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets or updates the next maintenance timestamp for a rubber products machine and flags it for crew assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"string">} machineLabel
 * @param {ActionParam.PrimitiveType<"string">} machineType
 * @param {ActionParam.PrimitiveType<"timestamp">} [maintenanceDue]
 * @param {ActionParam.PrimitiveType<"double">} operatingHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleMachineMaintenance extends ActionDefinition<scheduleMachineMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleMachineMaintenance';
    description: 'Sets or updates the next maintenance timestamp for a rubber products machine and flags it for crew assignment.';
    displayName: 'Schedule Machine Maintenance';
    modifiedEntities: {
      RubberProductsMachine: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleMachineMaintenance.ParamsDefinition;
    rid: 'ri.action.schedule-machine-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-machine-maintenance';

    signatures: scheduleMachineMaintenance.Signatures;
  };
  apiName: 'scheduleMachineMaintenance';
  type: 'action';
  unsanitizedApiName: 'schedule-machine-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleMachineMaintenance: scheduleMachineMaintenance = {
  apiName: 'scheduleMachineMaintenance',
  type: 'action',
  unsanitizedApiName: 'schedule-machine-maintenance',
  osdkMetadata: $osdkMetadata,
};
