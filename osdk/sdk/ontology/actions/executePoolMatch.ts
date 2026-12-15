import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executePoolMatch {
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
    executedAmount: {
      displayName: 'ExecutedAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionId: {
      displayName: 'ExecutionId';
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
    executionTimestamp: {
      displayName: 'ExecutionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matchedIntentId: {
      displayName: 'MatchedIntentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poolId: {
      displayName: 'PoolId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementFinalized: {
      displayName: 'SettlementFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Executes a pool-matching settlement between adherents using canonical Base L2 stablecoins.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matchedIntentId: ActionParam.PrimitiveType<'string'>;

    readonly poolId: ActionParam.PrimitiveType<'string'>;

    readonly settlementFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a pool-matching settlement between adherents using canonical Base L2 stablecoins.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executePoolMatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executePoolMatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a pool-matching settlement between adherents using canonical Base L2 stablecoins.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [executedAmount]
 * @param {ActionParam.PrimitiveType<"string">} executionId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [executionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} matchedIntentId
 * @param {ActionParam.PrimitiveType<"string">} poolId
 * @param {ActionParam.PrimitiveType<"boolean">} [settlementFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executePoolMatch extends ActionDefinition<executePoolMatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executePoolMatch';
    description: 'Executes a pool-matching settlement between adherents using canonical Base L2 stablecoins.';
    displayName: 'Execute Pool Match';
    modifiedEntities: {
      MatchExecution: {
        created: true;
        modified: false;
      };
    };
    parameters: executePoolMatch.ParamsDefinition;
    rid: 'ri.action.execute-pool-match';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-pool-match';

    signatures: executePoolMatch.Signatures;
  };
  apiName: 'executePoolMatch';
  type: 'action';
  unsanitizedApiName: 'execute-pool-match';
  osdkMetadata: typeof $osdkMetadata;
}

export const executePoolMatch: executePoolMatch = {
  apiName: 'executePoolMatch',
  type: 'action',
  unsanitizedApiName: 'execute-pool-match',
  osdkMetadata: $osdkMetadata,
};
