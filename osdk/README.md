<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kawase-yui — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kawase-yui-v1`
- **Display Name**: Kawase Yui Remittance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kawaseYuiRemittanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kawaseYuiRemittanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AdherentMember` (PK: `entityId`) — A registered member of the religious-corp adherent network eligible for remittance participation.
- `AttestationRecord` (PK: `entityId`) — A cryptographically bound attestation artifact governing a specific remittance or compliance event.
- `RemittanceIntent` (PK: `entityId`) — A declared intent by an adherent member to initiate a multi-stable remittance within the pool.
- `PoolStateReport` (PK: `entityId`) — A snapshot of the pre-funded local-currency pool state including balances and liquidity metrics.
- `MatchExecution` (PK: `entityId`) — The execution record of a pool match between remittance intents under constitutional constraints.
- `JurisdictionAttestation` (PK: `entityId`) — A compliance attestation verifying that a remittance path satisfies multi-jurisdictional requirements.
