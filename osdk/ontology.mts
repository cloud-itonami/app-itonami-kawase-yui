import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdherentMember = defineObject({
  apiName: "AdherentMember",
  displayName: "Adherent Member",
  pluralDisplayName: "Adherent Members",
  description: "A registered member of the religious-corp adherent network eligible for remittance participation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberAlias: str(),
    jurisdictionCode: str(),
    registrationTimestamp: ts(),
    membershipActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "A cryptographically bound attestation artifact governing a specific remittance or compliance event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    issuedTimestamp: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemittanceIntent = defineObject({
  apiName: "RemittanceIntent",
  displayName: "Remittance Intent",
  pluralDisplayName: "Remittance Intents",
  description: "A declared intent by an adherent member to initiate a multi-stable remittance within the pool.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    senderMemberId: str(),
    targetCurrency: str(),
    declaredAmount: dbl(),
    intentTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPoolStateReport = defineObject({
  apiName: "PoolStateReport",
  displayName: "Pool State Report",
  pluralDisplayName: "Pool State Reports",
  description: "A snapshot of the pre-funded local-currency pool state including balances and liquidity metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poolCurrency: str(),
    availableLiquidity: dbl(),
    reportTimestamp: ts(),
    rebalanceRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatchExecution = defineObject({
  apiName: "MatchExecution",
  displayName: "Match Execution",
  pluralDisplayName: "Match Executions",
  description: "The execution record of a pool match between remittance intents under constitutional constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matchedAmount: dbl(),
    fxRateApplied: dbl(),
    executedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAttestation = defineObject({
  apiName: "JurisdictionAttestation",
  displayName: "Jurisdiction Attestation",
  pluralDisplayName: "Jurisdiction Attestations",
  description: "A compliance attestation verifying that a remittance path satisfies multi-jurisdictional requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceJurisdiction: str(),
    targetJurisdiction: str(),
    complianceCleared: bool(),
    attestedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberDeclaredIntent = defineLink({
  apiName: "memberDeclaredIntent",
  one: {
    object: objAdherentMember,
    metadata: {
      apiName: "declaredIntents",
      displayName: "declaredIntents",
      pluralDisplayName: "declaredIntents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemittanceIntent,
    metadata: {
      apiName: "declaringMember",
      displayName: "declaringMember",
      pluralDisplayName: "declaringMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntentMatchedExecution = defineLink({
  apiName: "intentMatchedExecution",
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
      apiName: "matchedIntent",
      displayName: "matchedIntent",
      pluralDisplayName: "matchedIntent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionAttestedBy = defineLink({
  apiName: "executionAttestedBy",
  one: {
    object: objMatchExecution,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "attestedExecution",
      displayName: "attestedExecution",
      pluralDisplayName: "attestedExecution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionGovernsExecution = defineLink({
  apiName: "jurisdictionGovernsExecution",
  one: {
    object: objJurisdictionAttestation,
    metadata: {
      apiName: "governedExecutions",
      displayName: "governedExecutions",
      pluralDisplayName: "governedExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchExecution,
    metadata: {
      apiName: "governingAttestation",
      displayName: "governingAttestation",
      pluralDisplayName: "governingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPoolStateInformsExecution = defineLink({
  apiName: "poolStateInformsExecution",
  one: {
    object: objPoolStateReport,
    metadata: {
      apiName: "informedExecutions",
      displayName: "informedExecutions",
      pluralDisplayName: "informedExecutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatchExecution,
    metadata: {
      apiName: "informingReport",
      displayName: "informingReport",
      pluralDisplayName: "informingReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kawaseYuiRemittanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kawaseYuiRemittanceGovernedRecords",
      displayName: "kawaseYuiRemittanceGovernedRecords",
      pluralDisplayName: "kawaseYuiRemittanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdherentMember,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kawaseYuiRemittanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kawaseYuiRemittanceDomainItems",
      displayName: "kawaseYuiRemittanceDomainItems",
      pluralDisplayName: "kawaseYuiRemittanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdherentMember,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAdherentMember = defineCreateObjectAction({
  objectType: objAdherentMember,
  apiName: "register-adherent-member",
  displayName: "Register Adherent Member",
  description: "Registers a new adherent member into the remittance substrate with jurisdiction binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberAlias: reqStr(),
    jurisdictionCode: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Allows an adherent member to declare a remittance intent for pool matching.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    senderMemberId: reqStr(),
    targetCurrency: reqStr(),
    declaredAmount: reqDbl(),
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
  description: "Executes a match between remittance intents against available pool liquidity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matchedAmount: reqDbl(),
    fxRateApplied: reqDbl(),
    executedTimestamp: reqTs(),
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
  description: "Issues a cryptographically bound attestation for a remittance or compliance event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    issuedTimestamp: reqTs(),
    statusLabel: reqStr(),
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
  description: "Approves a jurisdiction attestation confirming multi-jurisdictional compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceJurisdiction: reqStr(),
    targetJurisdiction: reqStr(),
    complianceCleared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGeneratePoolStateReport = defineCreateObjectAction({
  objectType: objPoolStateReport,
  apiName: "generate-pool-state-report",
  displayName: "Generate Pool State Report",
  description: "Generates a new pool state snapshot reflecting current liquidity and rebalance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    poolCurrency: reqStr(),
    availableLiquidity: reqDbl(),
    reportTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
