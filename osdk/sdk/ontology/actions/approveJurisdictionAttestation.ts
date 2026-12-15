import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveJurisdictionAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationTimestamp: {
      displayName: 'AttestationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    councilApprovalLevel: {
      displayName: 'CouncilApprovalLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    multiJurisdictionEnabled: {
      displayName: 'MultiJurisdictionEnabled';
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
   * Approves a jurisdiction attestation at the required Council approval level.
   */
  export interface Params {
    readonly attestationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly councilApprovalLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly multiJurisdictionEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a jurisdiction attestation at the required Council approval level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveJurisdictionAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveJurisdictionAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a jurisdiction attestation at the required Council approval level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} complianceStatus
 * @param {ActionParam.PrimitiveType<"integer">} councilApprovalLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [multiJurisdictionEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveJurisdictionAttestation extends ActionDefinition<approveJurisdictionAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveJurisdictionAttestation';
    description: 'Approves a jurisdiction attestation at the required Council approval level.';
    displayName: 'Approve Jurisdiction Attestation';
    modifiedEntities: {
      JurisdictionAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveJurisdictionAttestation.ParamsDefinition;
    rid: 'ri.action.approve-jurisdiction-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-jurisdiction-attestation';

    signatures: approveJurisdictionAttestation.Signatures;
  };
  apiName: 'approveJurisdictionAttestation';
  type: 'action';
  unsanitizedApiName: 'approve-jurisdiction-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveJurisdictionAttestation: approveJurisdictionAttestation = {
  apiName: 'approveJurisdictionAttestation',
  type: 'action',
  unsanitizedApiName: 'approve-jurisdiction-attestation',
  osdkMetadata: $osdkMetadata,
};
