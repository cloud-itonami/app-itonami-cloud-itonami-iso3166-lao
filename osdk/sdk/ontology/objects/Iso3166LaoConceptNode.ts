import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Iso3166LaoSchemeEntry } from './Iso3166LaoSchemeEntry.js';
import type { Iso3166LaoCrosswalkEdge } from './Iso3166LaoCrosswalkEdge.js';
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

export namespace Iso3166LaoConceptNode {
  export type PropertyKeys =
    | 'canonicalLabel'
    | 'canonicalTargetId'
    | 'classificationCode'
    | 'conceptNodeId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hierarchyDepth'
    | 'ontologyVerificationState'
    | 'parentConceptCode'
    | 'repositoryAnchorId'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly crosswalkEdges: Iso3166LaoCrosswalkEdge.ObjectSet;
    readonly schemeEntry: $SingleLinkAccessor<Iso3166LaoSchemeEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalLabel'
     */
    readonly canonicalLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationCode'
     */
    readonly classificationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConceptNodeId'
     */
    readonly conceptNodeId: $PropType['string'];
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
     *   display name: 'HierarchyDepth'
     */
    readonly hierarchyDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParentConceptCode'
     */
    readonly parentConceptCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Iso3166LaoConceptNode, Iso3166LaoConceptNode.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iso3166LaoConceptNode.Props = keyof Iso3166LaoConceptNode.Props,
  > = $Osdk.Instance<Iso3166LaoConceptNode, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iso3166LaoConceptNode.Props = keyof Iso3166LaoConceptNode.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Iso3166LaoConceptNode extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Iso3166LaoConceptNode';
  primaryKeyApiName: 'conceptNodeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Iso3166LaoConceptNode.ObjectSet;
    props: Iso3166LaoConceptNode.Props;
    linksType: Iso3166LaoConceptNode.Links;
    strictProps: Iso3166LaoConceptNode.StrictProps;
    requiredProps: 'conceptNodeId';
    apiName: 'Iso3166LaoConceptNode';
    description: 'Deterministic classification node implementing oac.KuniChiikiBunrui.';
    displayName: 'ISO3166-LAO Concept Node';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      crosswalkEdges: $ObjectMetadata.Link<Iso3166LaoCrosswalkEdge, true>;
      schemeEntry: $ObjectMetadata.Link<Iso3166LaoSchemeEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'conceptNodeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalLabel'
       */
      canonicalLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationCode'
       */
      classificationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConceptNodeId'
       */
      conceptNodeId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HierarchyDepth'
       */
      hierarchyDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentConceptCode'
       */
      parentConceptCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Iso3166LaoConceptNode';
    status: 'ACTIVE';
    titleProperty: 'conceptNodeId';
    type: 'object';
    visibility: undefined;
  };
}

export const Iso3166LaoConceptNode = {
  type: 'object',
  apiName: 'Iso3166LaoConceptNode',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'conceptNodeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Iso3166LaoConceptNode',
  },
} satisfies Iso3166LaoConceptNode & { internalDoNotUseMetadata: { rid: string } } as Iso3166LaoConceptNode;
