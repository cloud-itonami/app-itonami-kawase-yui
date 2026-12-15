export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kawase-yui" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kawase-yui-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kawaseyuiremittance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKawaseYui" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kawase Yui Remittance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Constitutional-bounded multi-stable adherent remittance substrate with pre-funded local-currency pool topology, attestations, and jurisdictional compliance for religious-corp mutual-aid settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kawase-yui-remittance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdherentMember": "entityId",
  "PoolStateReport": "entityId",
  "RemittanceIntent": "entityId",
  "AttestationRecord": "entityId",
  "MatchExecution": "entityId",
  "JurisdictionAttestation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-adherent-member": {
    "objectType": "AdherentMember",
    "primaryKey": "entityId"
  },
  "declare-remittance-intent": {
    "objectType": "RemittanceIntent",
    "primaryKey": "entityId"
  },
  "execute-pool-match": {
    "objectType": "MatchExecution",
    "primaryKey": "entityId"
  },
  "issue-attestation-record": {
    "objectType": "AttestationRecord",
    "primaryKey": "entityId"
  },
  "approve-jurisdiction-attestation": {
    "objectType": "JurisdictionAttestation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
