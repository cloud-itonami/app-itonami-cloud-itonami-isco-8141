import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateLogisticsTaskForApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedDuration: {
      displayName: 'EstimatedDuration';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    taskCompleted: {
      displayName: 'TaskCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    taskDescription: {
      displayName: 'TaskDescription';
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
   * Flags a logistics coordination task for human-in-the-loop approval when the governor determines escalation is required.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDuration?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly taskCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a logistics coordination task for human-in-the-loop approval when the governor determines escalation is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateLogisticsTaskForApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateLogisticsTaskForApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a logistics coordination task for human-in-the-loop approval when the governor determines escalation is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDuration]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"boolean">} [taskCompleted]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateLogisticsTaskForApproval extends ActionDefinition<escalateLogisticsTaskForApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateLogisticsTaskForApproval';
    description: 'Flags a logistics coordination task for human-in-the-loop approval when the governor determines escalation is required.';
    displayName: 'Escalate Logistics Task for Approval';
    modifiedEntities: {
      LogisticsCoordinationTask: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateLogisticsTaskForApproval.ParamsDefinition;
    rid: 'ri.action.escalate-logistics-task-for-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-logistics-task-for-approval';

    signatures: escalateLogisticsTaskForApproval.Signatures;
  };
  apiName: 'escalateLogisticsTaskForApproval';
  type: 'action';
  unsanitizedApiName: 'escalate-logistics-task-for-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateLogisticsTaskForApproval: escalateLogisticsTaskForApproval = {
  apiName: 'escalateLogisticsTaskForApproval',
  type: 'action',
  unsanitizedApiName: 'escalate-logistics-task-for-approval',
  osdkMetadata: $osdkMetadata,
};
