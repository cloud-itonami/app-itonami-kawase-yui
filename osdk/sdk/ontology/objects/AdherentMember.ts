import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RemittanceIntent } from './RemittanceIntent.js';
import type { AttestationRecord } from './AttestationRecord.js';
import type { JurisdictionAttestation } from './JurisdictionAttestation.js';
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

export namespace AdherentMember {
  export type PropertyKeys =
    | 'activeStatus'
    | 'adherentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'membershipTier'
    | 'registrationTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestationRecords: $SingleLinkAccessor<AttestationRecord>;
    readonly jurisdictionAttestations: $SingleLinkAccessor<JurisdictionAttestation>;
    readonly remittanceIntents: RemittanceIntent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveStatus'
     */
    readonly activeStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AdherentId'
     */
    readonly adherentId: $PropType['string'] | undefined;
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
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MembershipTier'
     */
    readonly membershipTier: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationTimestamp'
     */
    readonly registrationTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AdherentMember, AdherentMember.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdherentMember.Props = keyof AdherentMember.Props,
  > = $Osdk.Instance<AdherentMember, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdherentMember.Props = keyof AdherentMember.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdherentMember extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdherentMember';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdherentMember.ObjectSet;
    props: AdherentMember.Props;
    linksType: AdherentMember.Links;
    strictProps: AdherentMember.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AdherentMember';
    description: 'A registered adherent of the religious-corp who participates in the mutual-aid remittance network under Charter §1.5 constraints.';
    displayName: 'Adherent Member';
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
      attestationRecords: $ObjectMetadata.Link<AttestationRecord, false>;
      jurisdictionAttestations: $ObjectMetadata.Link<JurisdictionAttestation, false>;
      remittanceIntents: $ObjectMetadata.Link<RemittanceIntent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveStatus'
       */
      activeStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdherentId'
       */
      adherentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipTier'
       */
      membershipTier: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationTimestamp'
       */
      registrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.AdherentMember';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdherentMember = {
  type: 'object',
  apiName: 'AdherentMember',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdherentMember',
  },
} satisfies AdherentMember & { internalDoNotUseMetadata: { rid: string } } as AdherentMember;
