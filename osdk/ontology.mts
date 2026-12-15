import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kawase-yui under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdherentMember = defineObject({
  apiName: "AdherentMember",
  displayName: "Adherent Member",
  pluralDisplayName: "Adherent Members",
  description: "A registered adherent of the religious-corp who participates in the mutual-aid remittance network under Charter §1.5 constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adherentId: str(),
    jurisdictionCode: str(),
    membershipTier: int(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoolStateReport = defineObject({
  apiName: "PoolStateReport",
  displayName: "Pool State Report",
  pluralDisplayName: "Pool State Reports",
  description: "Snapshot of a pre-funded local-currency pool's liquidity state, including balances, reserves, and settlement capacity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolId: str(),
    stablecoinPair: str(),
    reserveBalance: dbl(),
    availableLiquidity: dbl(),
    reportTimestamp: ts(),
    settlementEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemittanceIntent = defineObject({
  apiName: "RemittanceIntent",
  displayName: "Remittance Intent",
  pluralDisplayName: "Remittance Intents",
  description: "A declared intent by an adherent to send or receive funds through the mutual-aid remittance substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intentId: str(),
    senderAdherentId: str(),
    recipientAdherentId: str(),
    amount: dbl(),
    intentTimestamp: ts(),
    constitutionalCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "A cryptographically attested record (deposit, FX rate, jurisdiction, rebalance, or silen review) within the lexicon system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    attestationType: str(),
    subjectEntityId: str(),
    attestationTimestamp: ts(),
    verifiedStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchExecution = defineObject({
  apiName: "MatchExecution",
  displayName: "Match Execution",
  pluralDisplayName: "Match Executions",
  description: "A recorded execution of a pool-matching settlement between adherents using canonical Base L2 stablecoins.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    executionId: str(),
    matchedIntentId: str(),
    poolId: str(),
    executedAmount: dbl(),
    executionTimestamp: ts(),
    settlementFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAttestation = defineObject({
  apiName: "JurisdictionAttestation",
  displayName: "Jurisdiction Attestation",
  pluralDisplayName: "Jurisdiction Attestations",
  description: "An attestation confirming a jurisdiction's compliance with constitutional constraints for remittance participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    complianceStatus: bool(),
    councilApprovalLevel: int(),
    attestationTimestamp: ts(),
    multiJurisdictionEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdherentRemittanceIntents = defineLink({
  apiName: "adherentRemittanceIntents",
  one: {
    object: objAdherentMember,
    metadata: {
      apiName: "remittanceIntents",
      displayName: "remittanceIntents",
      pluralDisplayName: "remittanceIntents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemittanceIntent,
    metadata: {
      apiName: "adherentMember",
      displayName: "adherentMember",
      pluralDisplayName: "adherentMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRemittanceIntentMatchExecutions = defineLink({
  apiName: "remittanceIntentMatchExecutions",
  one: {
    object: objRemittanceIntent,
    metadata: {
      apiName: "matchExecutions",
      displayName: "matchExecutions",
      pluralDisplayName: "matchExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchExecution,
    metadata: {
      apiName: "remittanceIntent",
      displayName: "remittanceIntent",
      pluralDisplayName: "remittanceIntent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchExecutionPoolStates = defineLink({
  apiName: "matchExecutionPoolStates",
  one: {
    object: objMatchExecution,
    metadata: {
      apiName: "poolStates",
      displayName: "poolStates",
      pluralDisplayName: "poolStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPoolStateReport,
    metadata: {
      apiName: "matchExecution",
      displayName: "matchExecution",
      pluralDisplayName: "matchExecution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestationRecordsSubjectEntities = defineLink({
  apiName: "attestationRecordsSubjectEntities",
  one: {
    object: objAttestationRecord,
    metadata: {
      apiName: "subjectAdherents",
      displayName: "subjectAdherents",
      pluralDisplayName: "subjectAdherents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdherentMember,
    metadata: {
      apiName: "attestationRecords",
      displayName: "attestationRecords",
      pluralDisplayName: "attestationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionAttestationsAdherents = defineLink({
  apiName: "jurisdictionAttestationsAdherents",
  one: {
    object: objJurisdictionAttestation,
    metadata: {
      apiName: "coveredAdherents",
      displayName: "coveredAdherents",
      pluralDisplayName: "coveredAdherents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdherentMember,
    metadata: {
      apiName: "jurisdictionAttestations",
      displayName: "jurisdictionAttestations",
      pluralDisplayName: "jurisdictionAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAdherentMember = defineCreateObjectAction({
  objectType: objAdherentMember,
  apiName: "register-adherent-member",
  displayName: "Register Adherent Member",
  description: "Registers a new adherent into the mutual-aid remittance network under constitutional constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adherentId: reqStr(),
    jurisdictionCode: reqStr(),
    membershipTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclareRemittanceIntent = defineCreateObjectAction({
  objectType: objRemittanceIntent,
  apiName: "declare-remittance-intent",
  displayName: "Declare Remittance Intent",
  description: "Declares a remittance intent by an adherent, validating against Charter §1.5 and §2(b) constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intentId: reqStr(),
    senderAdherentId: reqStr(),
    recipientAdherentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecutePoolMatch = defineCreateObjectAction({
  objectType: objMatchExecution,
  apiName: "execute-pool-match",
  displayName: "Execute Pool Match",
  description: "Executes a pool-matching settlement between adherents using canonical Base L2 stablecoins.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    executionId: reqStr(),
    matchedIntentId: reqStr(),
    poolId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAttestationRecord = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "issue-attestation-record",
  displayName: "Issue Attestation Record",
  description: "Issues a new attestation record (deposit, FX rate, jurisdiction, rebalance, or silen review).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    attestationType: reqStr(),
    subjectEntityId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveJurisdictionAttestation = defineCreateObjectAction({
  objectType: objJurisdictionAttestation,
  apiName: "approve-jurisdiction-attestation",
  displayName: "Approve Jurisdiction Attestation",
  description: "Approves a jurisdiction attestation at the required Council approval level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    complianceStatus: reqBool(),
    councilApprovalLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
