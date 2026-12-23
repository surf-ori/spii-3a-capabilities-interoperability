# SPII Practical Interoperability Guidelines

**Deliverable 3A of SPII · Draft 0.5 · 19 December 2026**

> **Status: draft for discussion.** Nothing here is agreed yet. This draft brings together two
> pieces of work:
>
> - **Part B, research objects: the FAIR metadata recommendations,** follows the working document
>   *Connecting Dutch Open Science Infrastructures: creating a practical pathway to interoperability*
>   of the SPII interoperability team, in its version after the second review round (15 December 2026;
>   see section 12). Items marked *(under discussion)* are still open there. The final version of that
>   document is expected at the end of December 2026; this part will follow it.
> - **Part C, the service: interoperability between tools** (discovery, description, data contracts,
>   agent access), comes from draft 0.1 of these guidelines (8 December 2026) and the meeting of the SPII
>   core group on 9 December 2026. Draft 0.3 (11 December 2026) adds the open standards that make
>   Part C checkable: registered well-known addresses, Event Notifications with Linked Data
>   Notifications, the Solid Protocol, Really Simple Licensing (RSL) and Agentic Resource Discovery
>   (ARD), a new section 9 on checking automatically, and a comparison with the EOSC recommendations of
>   TF-2026 (section 1.6).
>
> This combined text was drafted with AI assistance (Claude) by Maurice Vanderfeesten (SURF). Give
> feedback through the [issue tracker](https://github.com/surf-ori/spii-3a-capabilities-interoperability/issues).

**Levels.** Each recommendation is *critical*, *important* or *useful*, as in the working document.
Critical means: required to take part in the network of interoperable infrastructures. Important
means: strongly recommended. Useful means: recommended where it applies.

**Effort.** Each recommendation names its easiest route, because implementation should stay
pragmatic and possible without much programming knowledge:

| Effort | What it takes | Example |
|---|---|---|
| ① File | Put a file on the web server | A JSON file at `/.well-known/api-catalog` |
| ② Template | Change the page template | A `<link>` element or embedded JSON-LD in each landing page |
| ③ Server | Change the server configuration | An HTTP `Link` header in Apache or nginx |
| ④ Code | Write or run software | An API, an OAI-PMH endpoint, an MCP server |

Where a standard allows more than one route, the guidelines accept the easiest one. An HTTP header
is never the only accepted route.

**What to do.** Each recommendation ends with *What to do*: the concrete steps for an infrastructure
provider. The Interoperability Assessment Tool (3B) shows the same steps next to each answer.

**Checked automatically.** Each recommendation says how it can be checked from the address of the
infrastructure or of one of its landing pages, without anyone filling in a form. That is how the
Interoperability Assessment Tool (3B) is meant to work: you give it an address and it reports what it
finds.

---

# Part A. Context

## 1. Why these guidelines

### 1.1 Recent interoperability guidelines

As EOSC enters its first operational phases, with a dozen EOSC Nodes being set up, work on
interoperability is speeding up. Two recent documents are the reference points of these guidelines:

- **CDIF 1.1**, the [Cross-Domain Interoperability Framework](https://cross-domain-interoperability-framework.github.io/cdifbook/)
  of CODATA for EOSC (October 2026): guidelines for exchanging and reusing FAIR resources across
  domains.
- **TF-2026**, [Practical semantic interoperability recommendations for the EOSC Federation](https://doi.org/10.5281/zenodo.22831063)
  (September 2026), with as its aim "what is sent is what is understood", focused on research
  datasets.

Others work on interoperability too: the OpenAIRE guidelines are widely used by repositories;
RO-Crate, which packages a research object with its metadata, is seen as a key enabler by research
infrastructures such as ELIXIR and BioFAIR; the ReSA working group on practical guidelines for FAIR
research software bridges theory and daily programming. The RDA models GORC (Global Open Research
Commons) and MaLDReTH, now merging, map the tools in each phase of the research lifecycle and, in
MaLDReTH's second phase (PRISM), the interoperability between them.

### 1.2 The situation in the Netherlands

Open Science NL has funded over 40 Open Science infrastructures that are now being built, and will
fund another dozen. Connecting these new infrastructures with each other and with existing ones
supports researchers along the research lifecycle, makes the network more useful, and, by avoiding
duplicate functionality, more sustainable.

The SPII reference model has three parts: (1) a set of principles (POSI with other relevant
principles), (2) a landscape that shows where an infrastructure sits, and (3) these practical
interoperability guidelines. Version 0.5 is due early in 2027, after which the model is to be
developed further under community governance.

### 1.3 Filling the gap between theory and practice

For someone building an Open Science infrastructure, EOSC can seem large, abstract and complicated,
and it is not always clear how to get there. Full integration with EOSC need not be the first goal;
adopting its relevant standards is what matters. SPII sits between the two: practical guidelines,
based on the EOSC standards that are relevant to all infrastructures, for the Dutch infrastructures
that exist or are being built, some of which will integrate with EOSC-NL and others not.

> *"These are the things you should understand and adhere to as infrastructure developer, and if you
> follow these guidelines, you will get a pathway to interoperability with other infrastructures."*

The guidelines are a step-by-step guide: take these things into account, be aware of the choices
you make and of what is already out there. Where EOSC has made a choice, the guidelines follow it;
they will be discussed with EOSC-NL.

### 1.4 Scope

Interoperability does not take the same form for every infrastructure. A data catalogue exchanges
descriptions of resources with many systems, across domains, so it needs generic, widely adopted
metadata standards. A research tool exchanges the data itself with a few other tools, often within
one domain, so its formats and APIs can be more specific. A full categorisation of infrastructures is
beyond this version; the SPII landscape (2A) helps an infrastructure find its place and its
neighbours.

- **Infrastructures:** any infrastructure that produces, holds or describes research resources, from
  research tools to repositories and catalogues. What they have in common is that they create, pass on
  or use metadata about these resources.
- **Research resources:** publications, datasets and software first; other research outputs later.
- **Level:** the exchange of FAIR metadata between infrastructures (Part B), and the hand-over between
  tools along the researcher's journey (Part C). Interoperability of the data themselves ("data
  integration" in EOSC terms) is left to EOSC, so formats for the data themselves are not prescribed in
  this version. For the bulk exchange of metadata, however, open columnar formats such as
  [Apache Parquet](https://parquet.apache.org/) are established practice and already in use in Dutch Open
  Science infrastructures; this route is included under A1. Further agreements on bulk exchange (updates,
  deletions, versioned snapshots, and table formats such as Apache Iceberg) are a topic for a later
  version.
- **The content of research objects:** the structure and full text of a publication itself (its sections,
  figures, equations, code and references) are out of scope in this version, as are the formats of data.
  For the full text of publications, [JATS](https://jats.nlm.nih.gov/) (ANSI/NISO Z39.96) is the
  established standard, and MECA (a NISO Recommended Practice) packages a manuscript for the hand-over
  between submission systems, preprint servers and production; the Open Exchange Architecture
  ([OXA](https://www.oxa.dev/)) is an emerging, web-native successor for modular, computational documents.
  Where a tool hands over a manuscript, its data contract names the format (G3.2). See *Modular research
  objects* at the end of Part B.
- **Kind of interoperability:** technical, syntactic and semantic. Legal and organisational
  interoperability follow in later versions.

### 1.5 Way of working and next steps

The recommendations of Part B were selected from CDIF and TF-2026 and placed in three categories:
critical, important or useful. A webinar on the preliminary guidelines is planned for
**22 January 2027**, followed by an online consultation. On **10 February 2027** the conference
*Next steps for SPII* discusses the continuation, further development and governance with the wider
community. Each version of the reference model is published on the
[SPII site](https://surf-ori.github.io/spii-overview/) and archived on Zenodo with a DOI.

First outlines for maintenance and governance, for the conference: the guidelines are maintained and
realigned when EOSC guidelines change; an editorial board decides on feedback and new versions; the
guidelines stay bottom-up and community-driven, and could be hosted by an existing body, such as the
Dutch interoperability network of the three TDCCs, with a funded community manager or secretariat.

### 1.6 Alignment with EOSC: the TF-2026 recommendations

The aim is that Dutch Open Science infrastructures are as compliant with EOSC as possible. TF-2026, the
recommendations of the semantic interoperability subgroup of the EOSC Association task force on
technical and semantic interoperability (Baumann et al., 2026), is the most concrete EOSC text for this.
It uses the same three levels as these guidelines (critical, important, useful), addresses each
recommendation to the EOSC Nodes (N), the EOSC Federation (F) or the EOSC Association (A), and says its
recommendations can serve as a self-assessment for current and future EOSC Nodes. Its core principle
is "what is sent is what is understood".

Part B already follows TF-2026 §2.2.1 and §2.2.2. The table below compares all 17 recommendations to the
EOSC Nodes with these guidelines. *Covered* means a recommendation here asks for the same; *partly*
means it asks for less; *proposal* means it is not yet in these guidelines and is proposed to the SPII
interoperability team, or is added to Part C in this draft.

| TF-2026 | Level | What it asks of an EOSC Node | In these guidelines |
|---|---|---|---|
| 2.1.1 | critical | Data as RDF, or machine-readable descriptions of the structure and meaning of non-RDF data (for example [CSVW](https://csvw.org/) or JSON-LD for tables) | Proposal: data-level semantics are outside Part B (section 1.4); for the team to decide |
| 2.1.2 | useful | Machine-readable dataset descriptions for machine learning, such as [Croissant](https://docs.mlcommons.org/croissant/docs/croissant-spec.html) | Added: G4.6 |
| 2.1.3 | critical | Machine-readable metadata for every dataset | Covered: F1–F3, IR1–IR4 |
| 2.1.4 | important | Mappings between data structures, values and vocabularies | Added: G3.3 |
| 2.1.5 | important | Semantic bundles: data with schema, vocabulary links, mappings, provenance and catalogue metadata, for example as RO-Crate | Partly: F3 (RO-Crate), G3.2 |
| 2.2.1 | critical | The latest DCAT as baseline for datasets, catalogues and data services, reusing application profiles (DCAT-AP and others); for DataCite or schema.org, a mapping to DCAT | Partly: F3 (DCAT for data; for publications the OpenAIRE profile of DataCite that the EOSC EU Node requires), G2.6 (data services, now important); proposal: a DCAT mapping for DataCite and schema.org records |
| 2.2.2 | critical | Vocabularies and identifier schemes as IRIs: SPDX, ROR, ORCID, RAiD, PIDINST; community SKOS vocabularies; CDIF universals | Covered: F1, IR1, IR2, IR4; universals not yet |
| 2.2.3 | important | CodeMeta for software, MOD for semantic artefacts, SKG-IF for exchange between knowledge graphs | Partly: F3 (CodeMeta), G2.6; proposal: SKG-IF; MOD for the SPII vocabularies (section 11) |
| 2.2.5 | useful | SHACL or [LinkML](https://linkml.io/) shapes alongside an application profile, for automatic validation | Added: G3.3, section 9 |
| 2.3.1 | critical | Unique, persistent identifiers for mapping specifications, semantic artefacts and their elements | Added: G3.3; for the SPII vocabularies, section 11 |
| 2.3.2 | important | SSSOM for simple mappings, with the FAIR mappings metadata model | Added: G3.3 |
| 2.3.4 | important | Mappings published in a mapping registry | Added: G3.3, once the Federation offers a registry |
| 2.4.1 | critical | Semantic artefacts that a node produces or uses are managed through a Semantic Artefact Catalogue (SAC) | Proposal: for vocabularies made in the Netherlands, including those of SPII (section 11) |
| 2.4.2 | critical | A SAC uses RDF standards, persistent identifiers and a public SPARQL endpoint | Applies to infrastructures that run a vocabulary service |
| 2.4.3 | critical | A SAC offers a standard API (at least Dublin Core; preferably MOD-API) | As 2.4.2 |
| 2.4.4 | critical | A SAC has content governance and curation | As 2.4.2 |
| 2.4.5 | useful | A SAC monitors and improves, with a sustainability statement and an editorial charter | As 2.4.2 |

TF-2026 makes 11 recommendations to the EOSC Federation, among them a mapping registry (2.3.3), FAIRness
guidelines and assessment services for semantic artefacts (2.5.1, 2.5.2), a validation ecosystem
(2.5.4), a list of endorsed SACs (2.6.2) and a governance body and working group on semantic
interoperability (2.6.1, 2.6.3). The Dutch infrastructures can contribute to these through SPII: 3B as
an assessment service whose results others can reuse (section 9), the SPII vocabularies as endorsed
semantic artefacts (section 11), and the governance of these guidelines (section 1.5) as a counterpart of
the EOSC working group. Two of its prospective recommendations support Part C directly: "contracts and
shared governance of federated semantic services to keep the services provided by nodes comparable and
testable" (§3.1, see G3), and a minimal disclosure profile for outputs made with AI assistance (§3.2,
see G4.7).

## 2. Two layers, one network

The kick-off meeting of the SPII core group (9 December 2026) named two kinds of interoperability:

- **One size fits all: FAIR metadata of research objects.** Every infrastructure that holds research
  objects lets their FAIR metadata circulate. This is **Part B**: the interoperability and the standards
  of the *research objects* (publications, data, software).
- **One size does not fit all: the researcher's journey.** Specific infrastructures need more
  intensive forms of interoperability to make the researcher's workflow seamless: the hand-over of a
  research object from one tool to the next, without download and upload. PRISM (MaLDReTH II) names
  the interaction types: metadata exchange, API integration, data exchange, file format conversion,
  plugin or extension, direct database connection, web service, and other (such as MCP for AI agents).
  This is **Part C**: the interoperability of the *service* itself.

In the terms of the [GORC International Model](https://doi.org/10.15497/RDA00119) (the elements SPII
uses across its deliverables):

| Part | About | GORC elements |
|---|---|---|
| **B** | the research objects a service holds | **Research objects**, with **Interoperability** and **Standards & conventions** |
| **C** | the service and its hand-over to other tools | **Services & tools**, with **Interoperability** and **Standards & conventions**; **ICT infrastructure** for access (section 7) |

Recording every relation in a central tool (as PRISM does) needs everyone to fill it in, and the
number of relations grows fast. Part C therefore advises standards with which each tool states its
own interfaces and exchanges, so that the network propagates itself, like DNS on the internet.

The parts support each other. The elements of Part C are the preconditions that make the FAIR
recommendations of Part B work in practice between machines:

| Part C element | Makes possible in Part B |
|---|---|
| G1 Discovery: API catalogue, FAIRiCat, Signposting, LDN inbox, registered well-known addresses | **A1**: the routes to retrieve, harvest and query metadata can be found by machines (ResourceSync for bulk); **F3**: the metadata record of a resource is found from its landing page |
| G2 Service description (EOSC profile) | **F** for the infrastructure itself: the service is findable and placed on the landscape |
| G3 Open data contracts (ODCS, Event Notifications) | **A1** how access is obtained, **IR2** access status and licence, **IR3** conditions, **F3** schema: per exchange, as a promise |
| G4 Agent access (MCP, ARD, RSL) | **A1** one more route, for AI agents, under the infrastructure's control; **IR2** the licence, also for AI use |
| Section 7, access across the seam | **A** for the researcher: signed in once, with the rights needed |
| Section 9, checking automatically | Every *Check* of Parts B and C, run from an address by 3B |

---

# Part B. Research objects: FAIR metadata recommendations

<div class="gorc-tiles" data-lit="research-objects interoperability standards" data-half="" data-label="Part B: research objects, interoperability, standards"></div>

*For every infrastructure that holds research objects.* Part B is about the research objects
(publications, data, software) and the standards for their metadata.

From the working document of the SPII interoperability team (version of 15 December 2026, after the
second review round). The text of the recommendations follows that document; the lines **Check**,
**Effort** and **What to do** are additions of this draft, for the assessment tool (3B).

The ultimate goal of FAIR is reuse: F, A and I are all needed to enable R. The metadata for F make a
resource findable; those for A state how it can be accessed; those for I and R describe aspects of its
interoperability and reusability. Full interoperability of the resource itself needs more ("data
integration"), which is outside this version. The recommendations aim at cross-domain
interoperability, so they leave out, for example, bibliographic metadata specific to publications.

## 3. Findable

*Research resources (publications, datasets, software) are easy to find for both humans and machines.*

### F1. Globally unique and persistent identifiers

The research resources, and important aspects of them, are assigned globally unique and persistent
identifiers.

- **Critical:** publications and datasets: a DOI (or a Handle for publications); software: a DOI or a
  SWHID; people: ORCID or ISNI; affiliations: ROR.
- **Important:** funding: the funder's ROR with a grant DOI, or, where the funder
  issues no grant DOIs, the funder's ROR with the grant number; versions: where applicable each version
  has its own PID, and the relation between versions is visible through the PID structure (a concept
  DOI) or through relations (such as IsNewVersionOf); RAiD for research projects (see IR4).
- **Useful:** PIDINST for instruments; IGSN for samples.
- *Notes:* a PID lets other infrastructures refer unambiguously to the same resource, person or
  organisation. A resource may have more than one PID. The PID landscape changes fast: the levels
  reflect how widely an identifier is adopted today, not its value, and are reviewed with each version.
- **Check:** the metadata record (found through F3 or G1.3) contains identifiers of these types, and
  they resolve (DOI via doi.org, ORCID via orcid.org, ROR via ror.org).
- **Effort:** none extra where the repository mints PIDs; otherwise ④.
- **What to do:** let your system mint or register a DOI for every publication, dataset and software
  release (with DataCite or Crossref, often a setting in the repository software); for software, a SWHID
  from Software Heritage is an alternative. Store people as ORCID IRIs (`https://orcid.org/…`) and
  organisations as ROR IRIs (`https://ror.org/…`) in the metadata record, not only as names. Give each new
  version its own DOI and relate it to the earlier one (a concept DOI, or `IsNewVersionOf`).
- *Sources:* [CDIF Core profile](https://cross-domain-interoperability-framework.github.io/cdifbook/metadata/core/) ·
  [TF-2026 §2.2.2](https://doi.org/10.5281/zenodo.22831063) · [ORCID](https://orcid.org) ·
  [ROR](https://ror.org) · [SWHID](https://www.swhid.org) · [RAiD](https://www.raid.org) ·
  [IGSN](https://www.igsn.org) · [PIDINST](https://docs.pidinst.org)

### F2. A minimal set of descriptive metadata elements

- **Critical:** resource type; name or title; creator; creation date; date of open availability;
  version (see also IR4).
- **Important, if applicable:** publisher.
- *Notes:* a shared minimal set makes resources of different infrastructures findable in the same
  way. *(under discussion)* Licence and access status can also support discovery; see IR2.
- **Check:** the record has these elements, with values.
- **Effort:** none extra in most repositories; ② or ④ otherwise.
- **What to do:** check that every exported record has the resource type, the title, the creators, the
  creation date, the date of open availability and the version, each with a value; make these fields
  required in the deposit form; add the publisher where it applies.
- *Sources:* [CDIF Core profile](https://cross-domain-interoperability-framework.github.io/cdifbook/metadata/core/) ·
  [CDIF Discovery profile](https://cross-domain-interoperability-framework.github.io/cdifbook/metadata/discovery/) ·
  [TF-2026 §2.2.1](https://doi.org/10.5281/zenodo.22831063) ·
  [COAR Resource Types](https://vocabularies.coar-repositories.org/resource_types/)

### F3. The metadata exchange format

- **Recommended format:** JSON-LD as the serialisation for exchanging metadata. RO-Crate is recommended
  where a set of related resources is exchanged as one package. This concerns the interface only: an
  infrastructure can store its metadata internally in the format most suitable to its needs.
- **Recommended schemas:**
  - *research data:* DCAT;
  - *research software:* CodeMeta; schema.org may also apply;
  - *publications:* CDIF and TF-2026 do not name a single schema for publications. The cross-domain minimal
    set (F2) applies in any case. For publication-specific metadata, follow the
    [OpenAIRE Guidelines](https://guidelines.openaire.eu/en/latest/) that apply to the type of system. They
    are the guidelines of the EOSC Federation's resource catalogues, and they lead for literature, data and
    software that should be findable in EOSC:
    - literature, institutional and thematic repositories: the
      [OpenAIRE Guidelines for Literature Repository Managers](https://openaire-guidelines-for-literature-repository-managers.readthedocs.io/en/v4.0.0/),
      version 4 (`oai_openaire`), an application profile based on Dublin Core and DataCite. This is the
      profile the EOSC EU Node requires for the registration of research product catalogues (see below);
    - CRIS systems: the [OpenAIRE Guidelines for CRIS Managers](https://openaire-guidelines-for-cris-managers.readthedocs.io/en/v1.2.0/),
      version 1.2 (CERIF-XML);
    - data archives: the [OpenAIRE Guidelines for Data Archives](https://guidelines.openaire.eu/en/latest/data/index.html),
      based on DataCite, alongside DCAT.

  DataCite or Crossref remain the schema for registering the DOI itself, depending on the registration
  agency used. For exchange with scientific knowledge graphs, TF-2026 recommends
  [SKG-IF](https://www.rd-alliance.org/groups/scientific-knowledge-graphs-interoperability-framework-skg-if-wg/).
  Note that the OpenAIRE profiles are XML-based and harvested via OAI-PMH (see A1); they exist alongside
  the JSON-LD recommendation above.
- **Important:** in addition, schema.org in JSON-LD for discovery, for example embedded in the landing
  page.
- *Notes:* crosswalks between metadata schemas exist or are being developed (for example between
  DataCite and schema.org by TS4NFDI). They are useful, but information may get lost; the minimal set
  (F2) limits that loss.
- *Why the OpenAIRE Guidelines (since draft 0.3, taken over in the working document of 15 December):* the working document of 22 November recommends "DataCite for
  publications (supplemented with Crossref elements where needed)", without further argument; its sources
  (the CDIF checklist and TF-2026 §2.2.1) do not prescribe it. EOSC does prescribe a format. The
  [EOSC Federation Handbook](https://doi.org/10.5281/zenodo.18454649) (version 2, January 2026) makes the Resource Catalogues capability (FC-2) mandatory for
  every EOSC Node, lists the [Registration of EOSC Research Product Catalogues in the EOSC EU Node](https://doi.org/10.5281/zenodo.23495147) among the mandatory guidelines (Annex 1), and says that the
  Federation references publications through OpenAIRE (§5.2.1). That guideline (version 3.3, October 2026)
  requires research product catalogues to offer OAI-PMH, to expose records that follow "the OpenAIRE
  Guidelines, co-designed by the repository community as DataCite schema application profile" (version
  4.1, `oai_openaire`; its schema is that of the Literature Repositories guidelines, version 4), and to
  register as a data source in [OpenAIRE PROVIDE](https://provide.openaire.eu/), which accepts repositories,
  aggregators, journals and CRIS systems (CRIS systems through the euroCRIS directory DRIS).
  Catalogues run by the OpenAIRE Graph, such as the Netherlands Research Portal, comply by default. The DURF
  project is aligning Dutch repositories and CRIS systems on these guidelines; DURF was not represented in
  the workshop of 4 November.
- **Check:** the landing page embeds JSON-LD (schema.org), or links a metadata record with
  `describedby` (G1.3) that parses as JSON-LD in one of the recommended schemas.
- **Effort:** ② (embedded JSON-LD in the page template) or ① (a JSON-LD file per resource, linked).
- **What to do:** add a `<script type="application/ld+json">` block with the schema.org description of
  the resource to the landing page template, or publish a JSON-LD file per resource and link it with
  `describedby`. Use DCAT for datasets and CodeMeta for software. If your system holds publications, or
  other research products that should be findable in EOSC, offer the OpenAIRE profile for your kind of
  system over OAI-PMH (`oai_openaire` for a repository, CERIF-XML for a CRIS) and register the system as a
  data source in [OpenAIRE PROVIDE](https://provide.openaire.eu/).
- *Sources:* [CDIF checklist for implementation](https://cross-domain-interoperability-framework.github.io/cdifbook/background/checklistforimplementation) ·
  [TF-2026 §2.2.1](https://doi.org/10.5281/zenodo.22831063) · [DCAT 3](https://www.w3.org/TR/vocab-dcat-3/) ·
  [DataCite 4.7](https://datacite-metadata-schema.readthedocs.io/en/4.7/) · [CodeMeta](https://codemeta.github.io/) ·
  [schema.org](https://schema.org) · [RO-Crate](https://www.researchobject.org/ro-crate/) ·
  [TS4NFDI](https://ts4nfdi.github.io/api-gateway/) · [OpenAIRE Guidelines](https://guidelines.openaire.eu/en/latest/) ·
  [SKG-IF](https://www.rd-alliance.org/groups/scientific-knowledge-graphs-interoperability-framework-skg-if-wg/) ·
  [Registration of EOSC Research Product Catalogues in the EOSC EU Node](https://doi.org/10.5281/zenodo.23495147)

## 4. Accessible

*The accessibility of research resources is facilitated by their metadata.*

### A1. The metadata are retrievable through standardised protocols

No single protocol is prescribed, as several common standards are in use.

- **Recommended by CDIF, as the basis for every infrastructure:**
  - metadata in JSON-LD embedded in, or linked from, the landing page of each resource (F3);
  - a sitemap that lists the landing pages, so that aggregators can find and harvest them;
  - FAIR Signposting, which points machines from the landing page to the metadata, the PID and the
    content (G1.3).
- **Other widely used routes, to be added depending on the use case.** They serve different purposes and
  complement each other:
  - harvest a collection: OAI-PMH (widely used, and required by OpenAIRE and the EOSC EU Node; it carries
    XML only, so JSON-LD cannot be offered through it);
  - query metadata: an API endpoint documented with OpenAPI; a SPARQL endpoint;
  - send notifications about new or changed resources: COAR Notify;
  - advertise which interfaces are available: FAIRiCat;
  - offer the complete metadata set as a bulk download: a dump in an open, documented format such as
    Apache Parquet.
- For HTTP APIs, the OpenAPI description should cover the operations, response structures, pagination,
  error handling and access requirements.
- Whatever route is chosen, an infrastructure should describe how access to the resource itself can be
  obtained, also when conditions apply.
- *Notes:* only metadata that machines can retrieve can be found and reused by other infrastructures.
- **Check:** the API catalogue (G1.1) lists at least one of these routes, and it answers: OAI-PMH
  `Identify`, an OpenAPI document, a SPARQL endpoint, a sitemap, or Signposting on landing pages.
- **Effort:** ① for a sitemap and the API catalogue; ② for Signposting with `<link>` elements; ④ for
  OAI-PMH, an API or SPARQL (often already in repository software).
- **What to do:** start with the CDIF basis: JSON-LD in or linked from every landing page (F3), a
  `sitemap.xml` with all landing pages (named in `robots.txt` with a `Sitemap:` line), and Signposting links
  on the landing pages (G1.3). Then add the routes your users need: OAI-PMH (needed for OpenAIRE and the
  EOSC EU Node), an API with an OpenAPI description, SPARQL, COAR Notify or a Parquet dump of all metadata.
  List every route in your API catalogue (G1.1).
- *Sources:* [CDIF checklist](https://cross-domain-interoperability-framework.github.io/cdifbook/background/checklistforimplementation) ·
  [FAIR Signposting](https://signposting.org/FAIR/) · [FAIRiCat](https://signposting.org/FAIRiCat/) ·
  [OAI-PMH](https://www.openarchives.org/pmh/) · [COAR Notify](https://coar-notify.net) ·
  [OpenAPI](https://www.openapis.org) · [OpenAIRE Guidelines](https://guidelines.openaire.eu/) ·
  [Apache Parquet](https://parquet.apache.org/) ·
  [Registration of EOSC Research Product Catalogues in the EOSC EU Node](https://doi.org/10.5281/zenodo.23495147)

## 5. Interoperable and reusable

*The metadata for I and R describe aspects of the interoperability and reusability of the research
resource. They are combined here because they are closely intertwined.*

### IR1. Semantic interoperability

- **Important:** for high-level elements used across domains, such as resource type and access status,
  use widely used shared vocabularies, for example COAR Resource Types and COAR Access Rights.
- **Useful:** IRI-identified controlled vocabularies chosen by the domain, preferably an existing,
  widely used one.
- *Notes:* shared vocabularies make a value mean the same in every infrastructure.
- **Check:** resource type and access status are IRIs from the COAR vocabularies.
- **Effort:** ② or ④ (a mapping in the metadata export).
- **What to do:** map your resource types and access statuses to COAR IRIs in the metadata export (for
  example a dataset is `http://purl.org/coar/resource_type/c_ddb1`, open access is
  `http://purl.org/coar/access_right/c_abf2`); for domain terms, pick an existing vocabulary whose terms
  have IRIs.
- *Sources:* [CDIF Concept Scheme profile](https://cross-domain-interoperability-framework.github.io/cdifbook/controlled-vocabularies/conceptprofile/) ·
  [TF-2026 §2.2.2](https://doi.org/10.5281/zenodo.22831063) · [COAR Vocabularies](https://vocabularies.coar-repositories.org/)

### IR2. Access status and licences

- **Critical:** access status in every record: open, embargoed, restricted or metadata only (COAR
  Access Rights); licences as an IRI (SPDX or Creative Commons).
- *Notes:* the access status tells whether a resource can be obtained; the licence tells what one may
  do with it.
- **Check:** every record has an access status IRI and a licence IRI; with Signposting, the landing
  page also has a `license` link.
- **Effort:** ② or ④.
- **What to do:** add to every record the access status (a COAR Access Rights IRI) and the licence as an
  IRI (for example `https://creativecommons.org/licenses/by/4.0/` or an SPDX licence URL); put the same
  licence on the landing page with `<link rel="license" href="…">`.
- *Sources:* [CDIF Core profile](https://cross-domain-interoperability-framework.github.io/cdifbook/metadata/core/) ·
  [TF-2026 §2.2.2](https://doi.org/10.5281/zenodo.22831063) · [COAR Access Rights](https://vocabularies.coar-repositories.org/access_rights/) ·
  [SPDX License List](https://spdx.org/licenses/) · [Creative Commons](https://creativecommons.org/licenses/)

### IR3. Access in case of conditions

- **Useful:** machine-readable conditions in ODRL, if you need to manage access policies (not relevant
  for open resources).
- *Notes:* machine-readable conditions allow access requests to be handled, partly, automatically.
- **Check:** restricted resources link an ODRL policy that parses.
- **Effort:** ① (an ODRL policy file per kind of condition) to ④.
- **What to do:** only if access is restricted: write the conditions as an ODRL policy (a JSON-LD file per
  kind of condition), link it from the record, and say who decides on access and how to ask for it.
- *Sources:* [CDIF Data Access](https://cross-domain-interoperability-framework.github.io/cdifbook/data-access/intro/) ·
  [ODRL](https://www.w3.org/TR/odrl-model/)

### IR4. Provenance, attribution and credit

- **Important:** RAiD for research projects; relations to source output and versions (for example
  IsDerivedFrom, IsNewVersionOf, IsSupplementTo, IsSupplementedBy).
- **Useful:** detailed provenance (PROV-O); contributor roles with CRediT (see also the ReSA task force
  on research software authorship and contribution).
- *Notes:* provenance and attribution show where a resource comes from and who contributed, which is
  needed for trust and credit. RO-Crate also captures provenance. A RAiD record (ISO 23527:2022) links a
  research activity to its people (ORCID), organisations (ROR), funding and outputs (DOIs), with a version
  history: a small graph around a project, in which each output keeps its own identifier. SURF is the RAiD
  Registration Agency for Europe.
- **Check:** relation types from the DataCite vocabulary are present where versions or sources exist;
  contributor roles, if given, are CRediT IRIs.
- **Effort:** ② or ④.
- **What to do:** record the relations to versions and sources with DataCite relation types
  (`IsNewVersionOf`, `IsDerivedFrom`, `IsSupplementTo`); add the RAiD of the project where there is one; if
  you record contributor roles, use the CRediT IRIs.
- *Sources:* [RAiD](https://www.raid.org) · [DataCite 4.7](https://datacite-metadata-schema.readthedocs.io/en/4.7/) ·
  [PROV-O](https://www.w3.org/TR/prov-o/) · [CRediT](https://credit.niso.org/) · [RO-Crate](https://www.researchobject.org/ro-crate/)

### Modular research objects (to watch)

Research is moving from the article as a sealed container to modules that can each be cited, checked,
reused and credited, and to graphs that connect them. The VIT^L framework of the NASEM Roundtable on
Aligning Incentives for Open Scholarship (Avissar-Whiting et al., 2026, open for comment) calls this
*research assembly*, and names the standards such a system needs: specifications for packaging (OXA) and
for linking records and their relationships (MIRA); PIDs for people, organisations, outputs and reviews;
metadata that supports versions and review; notifications between systems (COAR Notify); and open indexes
(OpenAlex). Most of these are already in these guidelines: the PIDs (F1), versions and relations (IR4),
packaging with RO-Crate (F3) and notifications (A1, G3.4).

- **OXA, the Open Exchange Architecture** (Cockett et al., 2026), describes the inside of a scientific
  document as a tree of typed, addressable JSON nodes, so that a figure, a dataset or a notebook in an
  article can be referenced and reused on its own. It is an exchange format between authoring tools
  (MyST, Quarto, Stencila, Jupyter) and publishing (JATS). Stewarded by the Continuous Science
  Foundation through an open RFC process; the schema is at an early version (0.2.1, CC0). Its first
  large implementation translated the bioRxiv and medRxiv archive (over 500,000 preprint versions) for
  openRxiv; eLife Pathways and Stencila are implementing it. An OXA document can be packaged in an
  RO-Crate (F3).
- **MIRA, Modular Interoperable Research Attribution**, represents research as a graph of signed,
  citable records: questions, claims, evidence, studies, protocols and requests. It is in early
  development, used in a small number of life-science labs. Nanopublications follow the same idea for
  machine-readable assertions with their provenance.
- **RAiD** (IR4) is already a small graph of this kind, around a research activity: the project with its
  people, organisations, funding and outputs, each with its own PID. SURF is the RAiD Registration
  Agency for Europe, which makes RAiD the step that Dutch infrastructures can take now.

These guidelines do not yet require any of them (see the open questions, section 13). A tool that hands
over manuscripts names JATS or OXA in its data contract (G3.2); a repository that holds the outputs of a
project records its RAiD (IR4).

---

# Part C. The service: interoperability between tools

<div class="gorc-tiles" data-lit="services interoperability standards" data-half="ict" data-label="Part C: services and tools, interoperability, standards; ICT for access"></div>

*For every service that hands research objects to other tools.* Part C is about the service itself: how
it is found, described, connected and used by agents. The research objects it delivers keep the FAIR
metadata of Part B, also inside the data contracts (G3).

## 6. A frictionless researcher journey

A researcher's work passes through many tools: from a data management plan to storage, from analysis
to a repository, from a publication platform to a review service. Today each step is a seam. The
researcher downloads the output of one tool, uploads it again in the next, signs in again and types the
same metadata into yet another form. Ideally, a hand-over takes one click, without thinking about data
formats. At every seam, three things should carry over:

1. **The researcher:** from where they are, straight to where the work continues.
2. **Access:** still signed in, with the rights needed (section 7).
3. **The research object and its metadata:** they come along, or the next tool fetches them by
   reference; no download and upload, no form filled in twice.

Four guidelines make this possible. The terms follow the SPII landscape (2A): research objects as in
the GORC International Model, research activities as the MaLDReTH stages plus Assessment, and
interaction types as in PRISM.

### G1. Decentralised tool discovery

**Aim.** A tool, or a researcher's agent, can find out from another tool's address alone what that tool
offers and which tools it works with, without a central registry.

**Two kinds of address.** A *well-known address* (`/.well-known/…`, [RFC 8615](https://www.rfc-editor.org/rfc/rfc8615))
says something about the whole site: its interfaces, its sign-in, its contact for security problems.
Signposting says something about one research object, on its landing page. G1 uses both: the API
catalogue for the site, Signposting for each object. The guidelines only use well-known addresses that are
in the [IANA register](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml), and invent
none. There is no registered address for data contracts or for a service description, so these are listed
in the API catalogue (G1.2, G1.4).

- **G1.1 API catalogue (critical).** A tool publishes a catalogue of its machine interfaces at
  `/.well-known/api-catalog`, as a Link Set (`application/linkset+json`, RFC 9264), following RFC 9727.
  Per interface: human-readable documentation (`service-doc`), machine-readable description such as an
  OpenAPI document (`service-desc`) and, where available, a status or metadata endpoint
  (`service-meta`). This is the pattern FAIRiCat defines for repositories (OAI-PMH, SPARQL, sitemaps),
  and so the advertisement route of A1.
  *What to do:* write a JSON file that lists each of your APIs with a link to its documentation (`service-doc`) and to its OpenAPI file (`service-desc`); serve it at `/.well-known/api-catalog` with the content type `application/linkset+json`. The service description form of 2B makes this file for you.
  *Check:* fetch the address and parse the Link Set. *Effort:* ① (some hosts need a setting to serve
  `/.well-known/` with the right content type).
- **G1.2 Service description (critical).** A tool publishes its service description (G2) at a stable
  address and links it from the API catalogue and from its home page with `describedby`.
  *What to do:* publish your service description (G2.1) at a stable address, list it in your API catalogue, and add `<link rel="describedby" type="application/json" href="…">` to your home page.
  *Check:* the link resolves to a valid description. *Effort:* ① and ②.
- **G1.3 Signposting on landing pages (important).** Landing pages of research objects carry FAIR
  Signposting: `cite-as`, `describedby`, `item`, `license`, `type`, `author`, and a `linkset` at level 2.
  The next tool then fetches the object and its metadata by following links: a deep link replaces
  download and upload. *What to do:* add `<link>` elements to the landing page template of your research objects: `cite-as` (the PID), `describedby` (the metadata record), `item` (each file), `license`, `type` and `author` (ORCID).
  *Check:* fetch a landing page and read the links. *Effort:* ② with `<link>`
  elements in the page template, or ① with a Link Set file per page; ③ HTTP `Link` headers are
  optional.
- **G1.4 Interoperability partners (important).** A tool lists, next to its own interfaces, the data
  contracts (G3) it offers and the ones it consumes, with the tools at the other end. These links make
  the network visible. *What to do:* for each data contract you offer or use, add a link in your API catalogue to the contract (G3.1) and to the API catalogue of the tool at the other end.
  *Check:* follow the links to the partners' catalogues. *Effort:* ①.
- **G1.5 An inbox for notifications (important).** A tool that takes part in hand-overs by notification
  (G3.4) has a [Linked Data Notifications](https://www.w3.org/TR/ldn/) (LDN) inbox, and makes it
  discoverable as [Event Notifications in Value-Adding Networks](https://www.eventnotifications.net)
  describes (§7.1): a link with relation `http://www.w3.org/ns/ldp#inbox` on its home page or landing pages,
  as a `<link>` element, an HTTP `Link` header or in their RDF description. A link with relation
  `https://eventnotifications.net/profile` names the community profile the inbox follows, such as COAR
  Notify (§7.3). The tool also lists the inbox and its service description in its API catalogue, as Event
  Notifications suggests for service descriptions (§7.4).
  *What to do:* if you take part in hand-overs by notification, run an LDN inbox (COAR Notify software has one), point to it from your home page with `<link rel="http://www.w3.org/ns/ldp#inbox" href="…">`, and list it in your API catalogue.
  *Check:* find the inbox link from the address, and fetch the inbox (an LDN inbox answers a GET with the
  list of notifications it accepted, or refuses access). *Effort:* ② for the link; ④ for the inbox itself.
- **G1.6 Routing tables (useful).** A tool keeps a table of compatible services by harvesting its
  partners' catalogues, adds a link to its own catalogue when it starts using another tool's contract,
  and may announce the new relation with a notification (an *Announce* in Event Notifications; COAR
  Notify *Announce Relationship*). *What to do:* when you start using another tool's contract, add that relation to your API catalogue; you may announce it to the partner with a notification.
  *Check:* links are found in both directions. *Effort:* ①, with ④ for
  notifications.
- **G1.7 Registered well-known addresses where they apply (useful).** Where a tool offers one of these
  functions, it publishes it at the registered address, so that others find it without being told:
  - `/.well-known/resourcesync`: a [ResourceSync](https://www.openarchives.org/rs/1.1/resourcesync)
    Source Description (ANSI/NISO Z39.99-2017), for synchronising resources and metadata in bulk with
    resource lists, change lists and dumps (bulk exchange of metadata is left for a later version, section 1.4);
  - `/.well-known/void`: a [VoID](https://www.w3.org/TR/void/) description of a Linked Data set or
    SPARQL endpoint;
  - `/.well-known/openid-configuration` and `/.well-known/oauth-protected-resource`
    ([RFC 9728](https://www.rfc-editor.org/rfc/rfc9728)) for sign-in and protected APIs (section 7, G4.4);
  - `/.well-known/security.txt` ([RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)): whom to tell about
    a security problem.

  *What to do:* for each of these functions your service offers, publish the file at its registered address; every service can at least publish `/.well-known/security.txt` with a `Contact:` line.
  *Check:* fetch each address; a 404 is fine when the tool does not offer the function. *Effort:* ① each.

  *EOSC Nodes.* An infrastructure that is an EOSC Node, such as a national node, also publishes the
  node discovery file that the EOSC catalogue hackathons work with: a JSON file that lists the node's
  capabilities (resource catalogue, service catalogue, sign-in and others), each with its status,
  endpoints and API description, at `/.well-known/eosc-federation/node`. It plays the same role for a
  node as the API catalogue for a tool. The format comes from the "service capability discovery" of the
  EOSC Beyond project; the address was chosen at the first hackathon and is, in the words of its
  organiser, "in no way official" ([Povey, 2026](https://www.marcus-povey.co.uk/2026/07/13/eosc-node-dcat-service-catalogue-implementation-guide/)).
  The [EOSC Node Discovery](https://gitlab.com/aria-php/eosc-node-discovery) library also accepts a
  link with relation `https://w3id.org/eosc/federation/node`, but that identifier does not resolve yet
  (December 2026), and the address is not registered with IANA.
- **G1.8 Readable from the browser (useful).** The public files of G1 to G4 (the API catalogue, the service
  description, data contracts, the MCP Server Card, `ard.json`, the RSL file and the registered well-known
  files of G1.7) are served with the header `Access-Control-Allow-Origin: *`. This is the CORS protocol of the
  Fetch Standard (WHATWG). Without that header a browser does not let a web page on another site read them,
  so browser-based tools (such as the assessment tool, 3B), catalogues and agents that run in a browser
  cannot use them. The header suits public, read-only files without sign-in; do not combine it with
  credentials. GitHub Pages sends it already.
  *What to do:* add the header `Access-Control-Allow-Origin: *` for the public files of G1 to G4 only (Apache: `Header set Access-Control-Allow-Origin "*"`; nginx: `add_header Access-Control-Allow-Origin *;`).
  *Check:* fetch the files with an `Origin` header and read `Access-Control-Allow-Origin` in the answer.
  *Effort:* ③ (one line in the server configuration), or none on hosts that send it already.

*Open questions.* No FAIR Signposting or FAIRiCat link relation points from one service to a service it
exchanges data with: an `item` with a `profile` for data contracts, or a new relation proposed to the
Signposting community?

### G2. Tool and service description

**Aim.** Every tool describes itself once, in the format EOSC already uses, so that it can be listed in
the catalogues of the EOSC Nodes and placed on the SPII landscape.

- **G2.1 EOSC service profile (critical).** A tool describes itself as an EOSC Service Bundle
  ([EOSC service catalogue specifications](https://github.com/EOSC-Lot-1/eosc-service-catalogues-specs/tree/v2.0.0),
  v2.0.0), with at least the required fields: id, name, webpage, description, scientific domains,
  categories, target users, language availabilities, technology readiness level and order type.
  *What to do:* describe your service in the service description form of 2B, or write the EOSC Service Bundle JSON by hand, with all required fields; publish the JSON at a stable address (G1.2).
  *Check:* validate against the specification. *Effort:* ① (a JSON file).
- **G2.2 Service classification (critical).** The description classifies the service with the EOSC
  service classification; the SPII 2A taxonomy maps these classes onto the landscape. *What to do:* pick the EOSC service categories that fit your service (in the 2B form).
  *Effort:* ①.
- **G2.3 Place on the landscape (important).** The description says which research object types the tool
  serves and which research activities it supports, with the ids of the 2A taxonomy. *What to do:* pick the research object types and the research activities (2A taxonomy) your service supports (in the 2B form).
  *Effort:* ①.
- **G2.4 Machine interfaces (important).** Until the EOSC profile has fields for interfaces, the
  description links the API catalogue (G1.1), the data contracts (G3) and any MCP server (G4). *What to do:* add the links to your API catalogue, your data contracts and your MCP server to the description (in the 2B form).
  *Effort:* ①.
- **G2.5 Registration (important).** The tool is registered in the catalogue of an EOSC Node (for the
  Netherlands: to be decided), from which the EOSC EU Node harvests it.
  *What to do:* submit the description to the catalogue of an EOSC Node; while the Dutch catalogue is being decided, add it to the SPII 2B catalogue.
- **G2.6 DCAT for services, CodeMeta for software (important).** Each endpoint in the API catalogue is
  also described as a [`dcat:DataService`](https://www.w3.org/TR/vocab-dcat-3/#Class:Data_Service)
  (DCAT 3), with its endpoint URL, its endpoint description (the OpenAPI document) and the datasets it
  serves. TF-2026 makes DCAT the critical baseline for datasets, catalogues and data services (§2.2.1),
  and notes that the European Commission counts EOSC as a data space, where DCAT is required. For the
  service description itself, the hackathon mapping from the EOSC service profile to DCAT and JSON-LD
  is a starting point ([Povey, 2026](https://www.marcus-povey.co.uk/2026/07/13/eosc-node-dcat-service-catalogue-implementation-guide/);
  a proof of concept, not canonical). The software behind the tool is described with CodeMeta, as F3
  and TF-2026 (§2.2.3) recommend, so that its version and licence are known. *What to do:* describe each endpoint as a `dcat:DataService` in JSON-LD (`dcat:endpointURL`, `dcat:endpointDescription` pointing to your OpenAPI file, `dcat:servesDataset`), and put a `codemeta.json` in the source repository of the software behind the service.
  *Effort:* ①.

*Open questions.* Where do the SPII fields go in the EOSC profile: as tags, alternative identifiers or a
proposed extension? Which Dutch catalogue registers the services?

### G3. Open data contracts

**Aim.** Every exchange between two tools is written down as a promise by the tool that delivers. The
contract is about the **research object** that is handed over: which research objects, described with
which FAIR metadata (Part B), in which format and schema, at which endpoint, with which access, under
which licence, how fresh and complete, and how you can check it. Because it is a contract, the way the information is
delivered does not change without notice. This follows the data-mesh approach of the DURF project and
the ORI data engineers at SURF. TF-2026 sees the same need at EOSC level: "contracts and shared
governance of federated semantic services to keep the services provided by nodes comparable and
testable" (§3.1). A contract is written with the tools that consume it: publish it with `status: draft`,
go through it with at least one of them, and then set it to `active`.

**How a contract is built.** The [Open Data Contract Standard](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/)
(ODCS v3.2.0) builds a contract section by section. Most of what goes into it, you have already worked
out: in the description of your service (G2; the Describe step of the SPII tools), in its alignment with
the principles (deliverable 1A: POSI with the SPII principles), and in the FAIR recommendations for its
research objects (Part B). The contract brings these together for one exchange, in a form that a machine
can check.

- **G3.1 A contract per exchange (critical).** For every exchange a tool offers, it publishes a data
  contract in the [Open Data Contract Standard](https://github.com/bitol-io/open-data-contract-standard)
  (ODCS v3.2.0) and links it from its API catalogue (G1.4). *What to do:* for every exchange you offer, write a data contract as a YAML file in ODCS v3.2.0, publish it, and link it from your API catalogue (G1.4). Start from the example under G3.2, or from the first contract that the Describe step of the SPII tools makes for you.
  *Check:* the contract parses and validates against the JSON Schema of ODCS v3.2.0.
  *Effort:* ① (a YAML file).
- **G3.2 Contents: the sections of ODCS (critical).** The contract fills in the core sections of ODCS
  and, where it can, the recommended ones. For a research object, the table says what each section
  states, and which of the things you described before it reuses.

  | ODCS section | Level | What the contract states | Reuses |
  |---|---|---|---|
  | [Fundamentals](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/fundamentals/) | core | `id`, `name`, `version`, `status` (draft, active, deprecated, retired), `domain`, `dataProduct`, `description.purpose` | Describe: the name, description, web page and provider. Principles: *Living will* and *Transparent operations* (a versioned contract and its change policy) |
  | Terms of use (`description.usage`, `description.limitations`, part of Fundamentals) | core | the licence of the metadata and of the objects; the conditions for access, with a link to the ODRL policy | Part B: IR2, IR3. Describe: the terms of use, access policy and privacy policy |
  | [Schema](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/schema/) | core | the community metadata schema, with the FAIR fields as properties and their allowed values (below) | Part B: F1, F2, F3, IR1, IR2, IR4 |
  | [Data quality](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/data-quality/) | recommended | rules a machine can run on every delivery, for example `nullValues` on the F2 fields and `invalidValues` with the `validValues` of a COAR vocabulary | Part B: F2, IR1; section 9 |
  | [Team](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/team/) | core | `team.name`, and `members` with their role (owner, data steward) | Describe: the provider. Principles: *Stakeholder governed*, *Transparent governance* |
  | [Support & communication channels](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/support-communication-channels/) | core | `support`: the `channel`, its `url`, the `tool` (email, ticket, ...) and its `scope` | Describe: the helpdesk e-mail, the security contact, the documentation |
  | [Service-level agreement](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/service-level-agreement/) | recommended | `slaProperties`: `frequency` (how often new records come), `latency`, `generalAvailability`, `retention`, `endOfSupport`, `endOfLife` | Principles: *Available and preserved* (retention, end of life), *Living will* (end of support) |
  | [Infrastructure & servers](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/infrastructure-servers/) | core | the endpoint URL and the exchange protocol, one server per route (below) | Part B: A1. Describe: the machine interfaces. G3.4: the inbox |
  | [AI context](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/context/) | recommended | `context`: `instructions` on how to use the data, `verifiedStatements` (a question with its verified answer) and `constraints` that AI agents must respect | G4 (agent access), G4.5 (RSL terms); Part B: IR3. Principles: *Ensure open and secure data accessibility* |
  | [Roles](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/roles/) | if applicable | the access roles and who approves them | Part B: IR3. Describe: the access policy |
  | [Pricing](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/pricing/) | if applicable | the price, if any | Principles: *Revenue generated from services, not data* |
  | [Custom properties](https://bitol-io.github.io/open-data-contract-standard/v3.2.0/custom-other-properties/) | core for SPII | `spiiResearchObjectType` (2A id), `spiiInteractionType` (PRISM), `spiiResearchActivities` (2A ids) | Describe: the stages of research (2A) |

  *The schema: the FAIR fields come back, with their values.* The community metadata schema of the
  exchange (F3: DCAT, CodeMeta, the OpenAIRE profile, DataCite, RO-Crate) goes in `schema`: the object's
  `physicalType` names the serialisation (JSON-LD, XML) and its `authoritativeDefinitions` link the schema.
  The fields that Part B asks for come back here as its properties: the identifiers (F1), the minimal set
  (F2, with `required: true`), the resource type and access status (IR1, IR2) and the relations (IR4).
  For each, the contract states the values it allows, so that a machine can check them (G3.3): an
  `enum` or a vocabulary in `authoritativeDefinitions` for a COAR term, a `logicalTypeOptions.pattern`
  for a DOI or an ORCID, `relationships` for links between objects. Where a community standard exists, the
  contract points to it instead of describing it again: OpenAPI for an endpoint, ODRL for conditions that
  go beyond a licence (IR3), the RDA DMP Common Standard for machine-actionable DMPs, RO-Crate for
  packaging, DataCite relation types for relations. Where the exchange is a manuscript or the full text of
  a publication, the schema is its document format: JATS, the established standard, or the emerging OXA
  (*Modular research objects*, end of Part B).

  *The servers: the endpoint and the protocol.* Each route of A1 is a server, with its endpoint URL as
  `location` and the environment (`production`, `test`). ODCS has server types for an `api` and for
  databases and files, but none for OAI-PMH or SPARQL: use `type: custom` with the endpoint as
  `location`, and name the protocol in `description` and as a custom property, for example
  `protocol: oai-pmh`, with the `metadataPrefix` in the description.

  <details><summary>An example, for the metadata of the datasets in a repository (it validates against the
  JSON Schema of ODCS v3.2.0)</summary>

  ```yaml
  # Fundamentals
  apiVersion: v3.2.0
  kind: DataContract
  id: https://repository.example.org/contracts/dataset-metadata
  name: Dataset metadata as DCAT in JSON-LD
  version: 1.0.0
  status: active
  domain: research data
  dataProduct: Dataset metadata of the repository
  # Terms of use
  description:
    purpose: The metadata of every dataset in the repository, for catalogues and for the next tool in the researcher's journey.
    usage: "Metadata licence: CC0 1.0. Each record states the access status and the licence of its dataset."
    limitations: Restricted datasets link an ODRL policy with the conditions for access.
  # Schema: the community metadata schema, with the FAIR fields and their allowed values
  schema:
    - name: dataset
      logicalType: object
      physicalType: JSON-LD record
      description: One dataset, as a dcat:Dataset.
      authoritativeDefinitions:
        - type: implementation
          url: https://www.w3.org/TR/vocab-dcat-3/
      properties:
        - name: identifier
          logicalType: string
          required: true
          unique: true
          description: "F1: the dataset's DOI, as https://doi.org/..."
          logicalTypeOptions:
            pattern: "^https://doi\\.org/10\\..+/.+$"
        - name: type
          logicalType: string
          required: true
          description: "F2, IR1: the resource type, a COAR Resource Types IRI"
          authoritativeDefinitions:
            - type: taxonomy
              url: https://vocabularies.coar-repositories.org/resource_types/
        - name: title
          logicalType: string
          required: true
          description: "F2: the title"
        - name: creator
          logicalType: array
          required: true
          description: "F1, F2: the creators, each with an ORCID IRI"
          items:
            logicalType: string
            logicalTypeOptions:
              pattern: "^https://orcid\\.org/\\d{4}-\\d{4}-\\d{4}-\\d{3}[\\dX]$"
        - name: created
          logicalType: date
          required: true
          description: "F2: the creation date"
        - name: available
          logicalType: date
          required: true
          description: "F2: the date of open availability"
        - name: version
          logicalType: string
          required: true
          description: "F2, IR4: the version"
        - name: accessRights
          logicalType: string
          required: true
          description: "IR2: the access status, a COAR Access Rights IRI"
          enum:
            - value: http://purl.org/coar/access_right/c_abf2
              label: open access
            - value: http://purl.org/coar/access_right/c_f1cf
              label: embargoed access
            - value: http://purl.org/coar/access_right/c_16ec
              label: restricted access
            - value: http://purl.org/coar/access_right/c_14cb
              label: metadata only access
        - name: license
          logicalType: string
          required: true
          description: "IR2: the licence, an SPDX or Creative Commons IRI"
        - name: isNewVersionOf
          logicalType: string
          description: "IR4: the PID of the previous version"
      # Data quality: rules a machine runs on every delivery
      quality:
        - id: no_empty_titles
          metric: nullValues
          mustBe: 0
          description: "F2: every record has a title."
  # Team
  team:
    name: Research data services of the repository
    members:
      - username: data-steward@repository.example.org
        role: data steward
  # Support & communication channels
  support:
    - channel: helpdesk
      tool: email
      url: mailto:support@repository.example.org
  # Service-level agreement
  slaProperties:
    - property: frequency
      value: 1
      unit: d
    - property: retention
      value: 10
      unit: y
  # Infrastructure & servers: one server per route (A1), with the endpoint and the protocol
  servers:
    - server: api
      type: api
      environment: production
      location: https://repository.example.org/api/datasets
    - server: oai-pmh
      type: custom
      environment: production
      location: https://repository.example.org/oai
      description: OAI-PMH 2.0, with the metadataPrefix oai_datacite.
      customProperties:
        - property: protocol
          value: oai-pmh
        - property: metadataPrefix
          value: oai_datacite
  # AI context
  context:
    instructions: Use the access status before you offer a file; cite a dataset by its DOI.
    verifiedStatements:
      - id: open-only
        question: Which datasets can be downloaded without conditions?
        answer: Those whose accessRights is open access.
    constraints:
      - id: no-training-restricted
        constraint: Do not use the files of restricted or embargoed datasets to train AI models.
  # Custom properties: the SPII terms
  customProperties:
    - property: spiiResearchObjectType
      value: dataset
    - property: spiiInteractionType
      value: metadata exchange
    - property: spiiResearchActivities
      value: [publish, share]
  ```

  </details>

  *What to do:* fill in the core sections (Fundamentals with the terms of use, Schema, Team, Support,
  Servers and the SPII custom properties), and where you can the recommended ones (Data quality, SLA, AI
  context). Reuse what you described before: the table says where (in the SPII assessment tool, each section's choice says it). *Check:* the core sections are present
  (checked automatically). *Effort:* ① to ② (a YAML file, from what you already have).
- **G3.3 Testable (important).** The values in the contract can be checked by a machine, so that every
  delivery can be tested: the schema states the allowed values of the FAIR fields, and the quality rules
  count what breaks them. A contract can be tested automatically, for example with the Data Contract CLI,
  which DURF uses. Where the schema is an RDF application profile, the contract links its
  [SHACL](https://www.w3.org/TR/shacl/) or [LinkML](https://linkml.io/) shapes, so that every record can
  be validated against the profile (TF-2026 §2.2.5). Where the two sides of an exchange use different
  schemas or vocabularies, the contract links the mapping between them. Simple correspondences are
  published in [SSSOM](https://mapping-commons.github.io/sssom/), with SKOS mapping relations by default;
  crosswalks that transform records are described with the
  [FAIR mappings metadata model](https://mapping-commons.github.io/fair-mappings-schema/). Mappings and
  the elements they map have unique, persistent identifiers, and are published in a mapping registry once
  the EOSC Federation offers one (TF-2026 §2.3). *What to do:* specify the allowed values of the FAIR
  fields in the schema, add quality rules, and test the contract in your build pipeline with the Data
  Contract CLI (`datacontract test`); if your schema is an RDF application profile, link its SHACL shapes;
  if your schema differs from your partner's, publish the mapping as an SSSOM file and link it from the
  contract.
  *Check:* run the contract's tests; validate sample records against the shapes; the mapping file parses
  and every mapped element is an IRI. *Effort:* ④ (once, in a pipeline).
- **G3.4 Hand-overs as notifications (important).** Not every exchange is a table of data. When the
  hand-over is a request or an announcement between two services ("review this preprint", "this dataset
  is now archived"), the contract follows the patterns of
  [Event Notifications in Value-Adding Networks](https://www.eventnotifications.net): Linked Data
  Notifications that carry [Activity Streams 2.0](https://www.w3.org/TR/activitystreams-core/) messages,
  either one-way (*Announce*; *Create*, *Update*, *Remove*) or as request and response (*Offer*, answered
  with *Accept* or *Reject*; *Undo*). For repositories and review services, [COAR Notify](https://coar-notify.net)
  is the community profile that implements these patterns. A notification links to the research object
  and to the service result rather than carrying their metadata; the receiver fetches them by following
  the links (G1.3). The contract names the pattern, the profile and the inbox (G1.5): the inbox is one of
  its servers; where the receiver then fetches data, ODCS describes that data.
  *What to do:* for requests and announcements between services, implement COAR Notify (or another Event Notifications profile), and name the pattern, the profile and the inbox in the contract.
  *Check:* the inbox and its profile are found, and the contract names a pattern. *Effort:* ④.

*ActivityPub.* Event Notifications use the vocabulary of [ActivityPub](https://www.w3.org/TR/activitypub/)
(Activity Streams 2.0), but for a different purpose: ActivityPub notifications are about what people do,
Event Notifications are about research objects and the services performed on them (Hochstenbach et al.,
2023). A tool may also offer an ActivityPub actor, for example so that people can follow new deposits from
the Fediverse; the guidelines do not require it.

*Open questions.* Event Notifications has not yet written its section on describing an LDN target, the
service that receives notifications (§10). A data contract per inbox, as in G3.4, could fill that gap: does
SPII propose it to the editors? Which custom properties does SPII define in ODCS, and under which names?

### G4. Agent access (AI readiness)

**Aim.** AI agents can make the hand-over between tools for the researcher, without a person having to
program the connection, and an infrastructure stays in control of how agents use it. The core group
(9 December 2026) noted that AI bots that scrape Open Science infrastructures put them under load and
sometimes make them unstable; a dedicated entrance for agents is one answer, and what "open" means when
some bots should be kept out is an open question.

The Model Context Protocol (MCP) is a standard way for an AI application to use the tools and data of a
service. A tool can offer an MCP server as code (a package an agent runs locally) or as a running service
(a remote endpoint). The MCP Registry lists servers with a `server.json` description.

- **G4.1 An MCP server (useful).** A tool offers an MCP server for the interfaces of its data contracts,
  as code or as a running service. *What to do:* offer an MCP server for the data your contracts describe, as a package agents run themselves or as a remote endpoint; start read-only, with public data.
  *Effort:* ④.
- **G4.2 Point to it (useful).** The tool lists its MCP server in its API catalogue (G1.1), with its
  `server.json` as the machine-readable description, and in its service description (G2.4); a landing page
  may point to it with Signposting. An agent that lands on the tool then finds the entrance meant for it.
  To be found by agents that do not read API catalogues, the tool can also publish an
  [Agentic Resource Discovery](https://agenticresourcediscovery.org/spec/) document at
  `/.well-known/ard.json` (earlier `/.well-known/ai-catalog.json`), which lists MCP servers and agents by
  media type. A tool that offers an agent of its own, rather than an MCP server, describes it with an
  agent card of the [Agent2Agent Protocol](https://a2a-protocol.org/latest/specification/) (A2A, version
  1.0, Linux Foundation) at `/.well-known/agent-card.json`, a registered address. The two complement each
  other: MCP lets an agent use a tool's functions and data, A2A lets agents hand tasks to each other. ARD comes from an industry working
  group and its address is not registered with IANA (December 2026), so the API catalogue stays the
  required route and ARD is an addition.
  *What to do:* list the MCP server and its `server.json` in your API catalogue and your service description; you may also publish `/.well-known/ard.json`.
  *Check:* the catalogue, and `ard.json` where present, link an MCP server description that parses.
  *Effort:* ① for the pointers.
- **G4.3 Contracts behind the tools (useful).** Each MCP tool refers to the data contract (G3) of the
  exchange it performs, so an agent knows what it gets, in which schema, under which licence and access.
  *What to do:* link, in the description of each MCP tool, the data contract of the exchange it performs.
- **G4.4 Access and limits (useful).** Remote MCP servers use OAuth 2.1 for authorisation and publish
  their protected resource metadata at `/.well-known/oauth-protected-resource` (RFC 9728), as the MCP
  specification asks, so that an agent finds where to sign in (section 7). The infrastructure can ask
  agents to sign in and set limits, instead of being scraped. *What to do:* for a remote MCP server that needs sign-in, use OAuth 2.1, publish `/.well-known/oauth-protected-resource`, and set limits per agent.
  *Check:* fetch the metadata. *Effort:* ③–④.
- **G4.5 Terms for AI use (useful).** A tool says in machine-readable form what AI systems may do with its
  content, with [Really Simple Licensing](https://rslstandard.org/rsl) (RSL 1.0): a `license.xml` file
  that permits or prohibits uses such as `ai-train` (training), `ai-input` (use in answers, for example
  through retrieval), `ai-all` and `search`, and can refer to an open licence such as Creative Commons.
  It points to the file with a `License:` line in `robots.txt`, or with a `<link rel="license"
  type="application/rsl+xml">` in its pages. RSL does not replace the licence of the content (IR2); it
  states it in a form AI crawlers read.
  *What to do:* write a `license.xml` (RSL 1.0) that says which AI uses you allow, referring to the licence of your content, and add a `License:` line with its address to `robots.txt`.
  *Check:* read `robots.txt` and parse the file it points to. *Effort:* ① (a file and a line in
  `robots.txt`), or ② for the link.
- **G4.6 Datasets ready for AI (useful).** Datasets meant for machine learning carry a
  [Croissant](https://docs.mlcommons.org/croissant/docs/croissant-spec.html) description in JSON-LD
  (MLCommons, version 1.0): their files, record sets, fields and how they relate, so that AI
  tools read them the same way (TF-2026 §2.1.2, §3.2). *What to do:* for datasets meant for machine learning, add a Croissant description in JSON-LD (files, record sets, fields) to the landing page or the RO-Crate.
  *Check:* the landing page or the RO-Crate contains
  a Croissant description that parses. *Effort:* ① or ②.
- **G4.7 Traceable agent work (useful).** When an agent makes a hand-over or produces metadata, a mapping
  or an annotation, the result records which tool or model made it, from which inputs, in which version,
  and whether a person reviewed it, for example with PROV-O, as TF-2026 proposes for outputs made with AI
  assistance (§3.2). *What to do:* when agents make hand-overs or produce metadata in your service, record which tool or model did it, its version, its inputs and whether a person reviewed it (PROV-O).
  *Effort:* ④.

*Open questions.* There is no settled standard yet for finding an MCP server from a website: the API
catalogue, ARD and proposals within MCP itself overlap. Which does 3B check, and which link relation does
G4.2 use on a landing page? How do infrastructures keep open access for people and for responsible agents
while managing load, and is RSL the way to say it? Is G4 part of version 0.5, or a topic for the conference
on 10 February 2027 (the fourth track on AI)?

## 7. Access across the seam

When the researcher moves from one tool to the next, access comes along. Tools that join the network:

- **critical:** support federated sign-in with OpenID Connect / OAuth2, in line with the
  [EOSC AAI Architecture 2025](https://doi.org/10.5281/zenodo.15388270), so that the researcher signs in
  once (for example through SURFconext or eduGAIN);
- **important:** let one tool act for the researcher at the next tool with a scoped token, for the rights
  that the data contract names, instead of asking the researcher to copy files;
- **important:** say in the data contract which access applies (open, after sign-in, after approval),
  with the access status of IR2;
- **important:** publish the sign-in configuration at the registered addresses
  (`/.well-known/openid-configuration` from
  [OpenID Connect Discovery 1.0](https://openid.net/specs/openid-connect-discovery-1_0.html), and
  `/.well-known/oauth-protected-resource` for a protected API, RFC 9728), so that another tool or an agent
  finds out how to sign in without manual set-up;
- **useful, to explore:** let researchers keep their own research objects in a personal data store. The
  [Solid Protocol](https://solidproject.org/TR/protocol) gives each researcher a *pod* and a WebID; tools
  get access to the pod with Solid-OIDC and the access rules the researcher sets, and the pod has an LDN
  inbox of its own. In the terms of Event Notifications, a pod is a Data Node and the tools that act on it
  are Service Nodes. The Solid Protocol is a draft report of a W3C Community Group (version 0.11.0, May
  2024), not a W3C standard.

## 8. Worked examples

**Plan → store.** A DMP tool publishes a contract "machine-actionable DMP" (RDA DMP Common Standard;
research object type: project and data; interaction type: metadata exchange; from Plan to Store). A
storage service consumes it: when the researcher moves to storage, the project, the expected datasets, the
licence and the retention period are already filled in. Both tools list each other in their API
catalogues. With G4, the researcher can also ask an agent: "set up storage for the datasets in my DMP";
the agent finds both MCP servers through the catalogues and makes the hand-over under the contract.

**Publish → review.** A repository publishes a contract "request review" that points to COAR Notify's
*Request Review* pattern, an *Offer* in the terms of Event Notifications (research object type:
publication; interaction type: web service; from Publish to Review). The repository finds the review
service's inbox from its address (G1.5) and sends the offer. The review service accepts, fetches the
publication by following the Signposting links on its landing page (G1.3), reads its metadata (F3) with
DOI, licence and access status (F1, IR2), and announces the finished review to the repository's inbox with
*Announce Review*.

**Citations → repositories.** [Hochstenbach, Verborgh and Van de Sompel (2023)](https://ruben.verborgh.org/publications/hochstenbach_code4lib_2023/)
report an experiment by Ghent University Library and IMEC IDLab (summer 2023) that shows the decentralised
version at work. Repository A tells repositories B, C and D that its publications cite their artifacts.
Each repository has an LDN inbox, run as a Solid server on its behalf; a citation extractor is a service
node; and an orchestrator (Koreografeye) decides with rules written in Notation3 which notification to send
next. The same building blocks appear in COAR Notify (repositories with overlay journals and review
services) and in the NDE-Usable programme of the Dutch Digital Heritage Network.

## 9. Checking it automatically

Every *Check* in Parts B and C starts from an address. Given the address of a tool, or of one of its
landing pages, the Interoperability Assessment Tool (3B) is meant to run these steps:

| Step | What 3B fetches | For | What it reports |
|---|---|---|---|
| 1 | `/.well-known/api-catalog` | G1.1, G1.8 | Link Set found and parsed; documentation and description per interface; readable from another site (CORS) |
| 2 | The service description it links | G1.2, G2 | Valid against the EOSC profile; 2A ids present |
| 3 | The data contracts it links | G1.4, G3 | ODCS parses and validates; the fields of G3.2 present |
| 4 | A landing page | G1.3, F1–F3, IR2 | Signposting links; metadata in a recommended schema; licence |
| 5 | The inbox link and its profile | G1.5, G3.4 | LDN inbox found; Event Notifications profile named |
| 6 | Registered well-known addresses | G1.7, section 7 | ResourceSync, VoID, sign-in configuration, security contact: present or not |
| 7 | MCP server description, `ard.json`, `agent-card.json` | G4.2, G4.4 | Found and parsed; protected resource metadata |
| 8 | `robots.txt` and the RSL file it names | G4.5 | `License:` line found; RSL parses |
| 9 | For an EOSC Node: its discovery file | G1.7 | Found, valid, declared endpoints answer |
| 10 | Sample metadata records, against the SHACL shapes of their profile | F3, G3.3 | Conforms, or which constraints fail |

The result is a report per recommendation: found and valid, found but not valid, not found, or not
applicable. A person is still needed for what cannot be seen from outside, such as whether a contract is
kept. The report itself is machine-readable and kept with the infrastructure it is about, so that others
can reuse it: TF-2026 asks the same of FAIRness assessments (§2.5.2), with the
[Data Quality Vocabulary](https://www.w3.org/TR/vocab-dqv/) or the FAIR Testing Interoperability
Framework ([FAIR-IF](https://ostrails.eu/fair-if)) of the OSTrails project. Because TF-2026 offers its recommendations as a
self-assessment for EOSC Nodes, 3B can include the node recommendations of section 1.6 as an EOSC module.

Checking is also a way to help good open standards spread. When the report shows whether a tool's LDN
inbox, its Event Notifications profile or its ResourceSync description can be found, implementing them
becomes a visible step towards interoperability rather than extra work nobody sees.

**An example to learn from.** The [EOSC Federation Hackathon tools](https://resources-dev.earth-data.eu/hackathon/)
(version 1.0, hosted by the EOSC Node Data Terra) already work this way for EOSC Nodes. *Discover* takes an
address and finds the node's discovery file: at an address that was given or registered, through a link
relation, or at the well-known address. It runs 15 numbered rules, and for each shows the verdict (passed,
warning, failed, not measured), what is checked, what was observed and the sources the rule rests on. It
gives a level from 0 to 5 with a next step, tries the declared endpoints with a limited number of requests
without scoring them, and exports the evidence as CSV. *Compare* sets the metadata of research products and
services of several nodes side by side, property by property, against the profile of the EOSC EU Node. The
rules are presented as working assumptions, a contribution to the Architecture & Federating Policies Working
Group of the EOSC Federation. 3B can follow the same design: numbered rules, each with its sources; a verdict
per rule; a level with a next step; evidence that can be exported. The SPII checks could also become extra
rules in a shared tool rather than a tool of their own.

## 10. Where we start

The dataset of Open Science components in the Netherlands (Bey, 2026, v0.1) lists 112 components. For 39
it records integration points; the most frequent are REST (11), JSON (9), OAI-PMH (7), JSON-LD (7), RDF (7)
and XML (5), with OpenID Connect (3) and SAML (1) for access and Linked Data Notifications (1) for
notifications. None mentions Signposting, an API catalogue, data contracts or MCP. Many Dutch repositories
already deliver to the OpenAIRE Graph, and through it to the Netherlands Research Portal; the EOSC EU Node
counts catalogues run by the OpenAIRE Graph as compliant (F3). The EOSC Federation
Hackathon tools list no discovery file yet for SURF as the Dutch national node (observed early December
2026). Part B builds on what
many already do (OAI-PMH, JSON-LD); Part C asks for something new, and should come with examples, templates
and an automatic check.

## 11. Relation to the other SPII deliverables

- **1A/1B, Values and Principles.** The guidelines put the principles into practice for interoperability,
  in particular a seamless experience for the researcher.
- **2A, Landscape.** Research object types, research activities, the EOSC crosswalk and the PRISM
  interaction types come from the 2A taxonomy. The landscape helps an infrastructure find the neighbours
  it needs to be interoperable with. The taxonomy is itself a semantic artefact, so TF-2026 applies to it:
  persistent IRIs for the vocabulary and its concepts (§2.3.1), a description with
  [MOD](https://fair-impact.github.io/MOD/index-en.html) (§2.2.3), the crosswalks published as SSSOM
  (§2.3.2), and publication in a Semantic Artefact Catalogue (§2.4.1), with a FAIRness check such as
  [FOOPS!](https://doi.org/10.5281/zenodo.14767999) or [O'FAIRe](https://github.com/agroportal/fairness) (§2.5.2). Existing catalogues to consider are
  [OntoPortal](https://ontoportal.org/) instances and the [TIB Terminology Service](https://terminology.tib.eu/ts),
  with registration in [FAIRsharing](https://fairsharing.org/) (TF-2026 §2.6).
- **2B, Mapping.** The API catalogues and contracts make it possible to map the connections between
  infrastructures automatically, instead of asking everyone to fill them in.
- **3B, Interoperability Assessment Tool.** Every recommendation has a *Check*: 3B takes an address and
  checks what can be checked automatically (section 9), so that an assessment does not depend on filling
  in a form.

## 12. The making of these guidelines

- **Modular research objects** (23 December 2026): after the VIT^L framework (December 2026) and the OXA
  paper (October 2026), the scope names the content of publications (JATS, MECA, OXA), the end of Part B
  describes modular research objects to watch (OXA, MIRA, nanopublications, RAiD), G3.2 names the document
  format of a manuscript exchange, and section 13 asks whether SPII takes a position.
- **Draft 0.5** (19 December 2026) rebuilds G3, the open data contracts, on the sections of ODCS v3.2.0
  (Fundamentals, Schema, Data quality, Team, Support, SLA, Servers, AI context), as datacontract.com
  builds a contract step by step: each section says what it states for a research object and which
  earlier answers it reuses (the description of the service, the principles, Part B). G3 is cut to its
  core: the former G3.3 (consumer first) is now part of the aim, G3.5 (community standards) part of
  G3.2, G3.4 and G3.7 (testable, mappings) are together G3.3, and G3.6 (notifications) is G3.4.
- **Draft 0.4** (15 December 2026) follows the working document after its second review round (15 December
  2026): bulk metadata exchange as Parquet in scope (section 1.4, A1), the OpenAIRE Guidelines for
  publications taken over (F3), SKG-IF and Crossref named (F3), and A1 built on the CDIF basis. After the
  feedback of Jason Maassen and Maurits van der Graaf on the same day, it makes Part B about the research
  objects and Part C about the service, each with its GORC elements; adds *What to do* to every
  recommendation; and states that a data contract is about the research object, with at least the FAIR
  elements of Part B in its ODCS file (G3.2).
- **Part B.** A first version was composed in a workshop on 4 November 2026 with Jason Maassen, Walter
  Baccinelli, Vedran Kasalica, Jasper Bedaux, Carlos Martinez, Rory Macneil and Maurits van der Graaf, and
  reviewed by Alex Brandsen, Rory Macneil, Jason Maassen, Walter Baccinelli and Jasper Bedaux, among others.
- **Part C.** Draft 0.1 (8 December 2026) came from notes by Maurice Vanderfeesten (SURF) and a meeting with
  the GORC/MaLDReTH task force; the meeting of the SPII core group on 9 December 2026 added the two layers,
  the pragmatic effort levels and agent access.
- **The DURF project** (data governance for a federated repository ecosystem) was not represented in the
  workshop of 4 November. Draft 0.3 brings in its alignment on the OpenAIRE Guidelines for publications,
  data archives and CRIS systems (F3), backed by the EOSC Federation Handbook and the EOSC EU Node's
  registration guideline.
- **G1.8** (14 December 2026) came from building the proof of concept of the assessment tool (3B): a check that
  runs in the browser can only read files that are served with CORS.
- **Draft 0.3** (11 December 2026) added the registered well-known addresses, Event Notifications in
  Value-Adding Networks and Linked Data Notifications, the Solid Protocol, RSL and ARD, and the automatic
  checks of section 9, so that adopting these open standards becomes a checkable step; and the comparison
  with TF-2026 (section 1.6), with G2.6, G3.4, G3.7 (since draft 0.5: G3.3), G4.6 and G4.7 as its consequences.
- **AI assistance.** In line with TF-2026's proposal for a minimal disclosure (§3.2): the text was drafted
  with Claude (Anthropic) from the sources named in each section; the sources and links were checked by
  fetching them; the working group has not yet reviewed drafts 0.3 to 0.5.

## 13. Open questions for the working group

1. Do the levels critical, important and useful work for Part C as they do for Part B?
2. Which link relation points from a tool to its partner tools (G1.4) and to its MCP server (G4.2)?
3. Where do the SPII fields go in the EOSC service profile (G2), and do we propose an extension?
4. Do we propose a data contract per inbox to the editors of Event Notifications, for their section on
   describing LDN targets (G3.4)?
5. Is agent access (G4) part of version 0.5, and how do infrastructures balance openness and control over
   AI bots: through the API catalogue, ARD, RSL, or all three?
6. Which checks can 3B run automatically (section 9), which need a person, and does 3B build on the EOSC
   Federation Hackathon tools, for example by contributing SPII rules to them?
7. Do we explore researcher-controlled pods (Solid) in a pilot (section 7)?
8. Does the interoperability team take over the change in F3 (the OpenAIRE Guidelines for publications,
   as the EOSC EU Node requires), and which gaps with TF-2026 (section 1.6) does it take up in Part B: data-level
   semantics, DCAT application profiles and a DCAT mapping for DataCite and schema.org, SKG-IF, CDIF
   universals?
9. Do we publish the SPII vocabularies in a Semantic Artefact Catalogue, and which one (an OntoPortal
   instance, the TIB Terminology Service), and register them in FAIRsharing?
10. Which Dutch catalogue registers the services (G2.5), and who maintains the guidelines?
11. Does SPII take a position on modular research objects (end of Part B): JATS and MECA for the hand-over
    of manuscripts, OXA as it matures, MIRA and nanopublications for claims, and RAiD, which SURF offers as
    the Registration Agency for Europe, as the graph around a research activity? Do the research
    resources of section 1.4 grow to include them?

## References

- *Agentic Resource Discovery* (ARD), specification. https://agenticresourcediscovery.org/spec/
- A2A Protocol Working Group (Linux Foundation). *Agent2Agent (A2A) Protocol Specification*, version 1.0.0.
  https://a2a-protocol.org/latest/specification/
- Avissar-Whiting, M., Corker, K. S., et al. (2026). *The VIT^L Research Framework: How a new way of sharing
  research can make science easier to check and build on.* Convergence. https://doi.org/10.62329/rdxj2446 ·
  https://www.convergescience.org/reports/vital-framework
- Bey, T. (2026). *Open Science components in the Netherlands digital research ecosystem* (Version 0.1)
  [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.20509749
- Bitol (LF AI & Data). *Open Data Contract Standard* (ODCS), v3.2.0. https://github.com/bitol-io/open-data-contract-standard
- CODATA. *Cross-Domain Interoperability Framework* (CDIF), version 1.1.
  https://cross-domain-interoperability-framework.github.io/cdifbook/
- Cockett, R., Bentley, N., Granados, M., et al. (2026). *OXA: An Open Exchange Architecture for Modular
  and Composable Scientific Content.* Proceedings of the SciPy Conference. https://doi.org/10.25080/ejwp2755 ·
  https://www.oxa.dev/
- COAR. *COAR Notify*. https://coar-notify.net · *COAR Vocabularies*. https://vocabularies.coar-repositories.org/
- DURF project. *Data governance for a federated repository ecosystem* (draft).
  https://durf-project.github.io/durf-data-mesh-architecture/
- *Event Notifications in Value-Adding Networks*. Living document, eds. P. Hochstenbach, M. Vander Sande,
  R. Dedecker, P. Walk, M. Klein and H. Van de Sompel. https://www.eventnotifications.net
- EOSC Association. *EOSC Federation Handbook*, version 2.0
  (30 January 2026). Zenodo. https://doi.org/10.5281/zenodo.18454649
- EOSC AAI Architecture 2025. Zenodo. https://doi.org/10.5281/zenodo.15388270
- EOSC Federation Hackathon tools (Discover, Compare), version 1.0. https://resources-dev.earth-data.eu/hackathon/
- EOSC Node Discovery, reference implementation of EOSC node capability discovery (PHP).
  https://gitlab.com/aria-php/eosc-node-discovery
- EOSC service catalogue specifications, v2.0.0. https://github.com/EOSC-Lot-1/eosc-service-catalogues-specs/tree/v2.0.0
- Baumann, K., Cecconi, B., Doerr, M., Gonzalez, E., Homo, J., Jonquet, C., Jouneau, T., Kesäniemi, J.,
  Kokkinaki, A., Marek, J., Med, M., Micsik, A., Pierkot, C., SANTORO, M., & Wichorowski, M. (2026).
  *Practical Semantic Interoperability recommendations for the EOSC Federation* (TF-2026). Zenodo.
  https://doi.org/10.5281/zenodo.22831063
- Hochstenbach, P., Verborgh, R., & Van de Sompel, H. (2023). Using Event Notifications, Solid and
  Orchestration for Decentralizing and Decoupling Scholarly Communication. *Code4Lib Journal*, 58
  (2023-12-04). https://journal.code4lib.org/articles/17823 · https://ruben.verborgh.org/publications/hochstenbach_code4lib_2023/
- IANA. *Well-Known URIs* register. https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml
- GORC International Model, version 1.1 (RDA, 2024). https://doi.org/10.15497/RDA00119
- Manghi, P., Athanasiou, S., Karmas, T., & Szegedi, P. (2026). *Registration of EOSC Research Product Catalogues in
  the EOSC EU Node* (Version 3.3). Zenodo. https://doi.org/10.5281/zenodo.23495147
- Manghi, P., & Bloisi, G. (2026). *Registration of EOSC Service Catalogues in the EOSC EU Node* (Version 7.2).
  Zenodo. https://doi.org/10.5281/zenodo.23494460
- Model Context Protocol. *Specification*. https://modelcontextprotocol.io/specification · *MCP Registry*.
  https://github.com/modelcontextprotocol/registry
- MIRA. *Modular Interoperable Research Attribution*. https://www.mira.science/
- NISO. *JATS: Journal Article Tag Suite*, version 1.4 (ANSI/NISO Z39.96-2024). https://jats.nlm.nih.gov/
- NISO. *Manuscript Exchange Common Approach* (MECA), NISO Recommended Practice (2023).
- NISO. *ResourceSync Framework Specification* (ANSI/NISO Z39.99-2017).
  https://www.openarchives.org/rs/1.1/resourcesync
- OpenID Foundation. *OpenID Connect Discovery 1.0 incorporating errata set 2* (final, 15 December 2023).
  https://openid.net/specs/openid-connect-discovery-1_0.html
- Povey, M. (2026). *EOSC Node DCAT Service Catalogue Implementation Guide* (blog, 13 July 2026).
  https://www.marcus-povey.co.uk/2026/07/13/eosc-node-dcat-service-catalogue-implementation-guide/
- OpenAIRE. *OpenAIRE Guidelines*. https://guidelines.openaire.eu/en/latest/ · *for Literature Repository Managers*,
  v4.0.0. https://openaire-guidelines-for-literature-repository-managers.readthedocs.io/en/v4.0.0/ · *for CRIS
  Managers*, v1.2.0. https://openaire-guidelines-for-cris-managers.readthedocs.io/en/v1.2.0/ · *for Data Archives*.
  https://guidelines.openaire.eu/en/latest/data/index.html · OpenAIRE PROVIDE. https://provide.openaire.eu/
- PRISM, Platform for Research Infrastructure Synergy Mapping (MaLDReTH II).
  https://github.com/adammoore/maldreth-infrastructure-interactions
- RDA DMP Common Standard for machine-actionable data management plans. https://doi.org/10.15497/rda00039
- RFC 8615, *Well-Known Uniform Resource Identifiers*. https://www.rfc-editor.org/rfc/rfc8615
- RFC 9116, *A File Format to Aid in Security Vulnerability Disclosure* (security.txt).
  https://www.rfc-editor.org/rfc/rfc9116
- RFC 9264 (Linkset). https://www.rfc-editor.org/rfc/rfc9264
- RFC 9727, *api-catalog: A Well-Known URI and Link Relation to Help Discovery of APIs*.
  https://www.rfc-editor.org/rfc/rfc9727
- RFC 9728, *OAuth 2.0 Protected Resource Metadata*. https://www.rfc-editor.org/rfc/rfc9728
- RAiD. *Research Activity Identifier* (ISO 23527:2022). https://www.raid.org
- RO-Crate. https://www.researchobject.org/ro-crate/
- FAIR-IMPACT. *Metadata for Ontology Description* (MOD). https://fair-impact.github.io/MOD/index-en.html
- FAIRsharing. https://fairsharing.org/ · OntoPortal. https://ontoportal.org/ · TIB Terminology Service.
  https://terminology.tib.eu/ts · O'FAIRe, ontology FAIRness evaluator. https://github.com/agroportal/fairness ·
  Garijo, D., & Poveda-Villalón, M. *FOOPS!: An Ontology Pitfall Scanner for the FAIR Principles*
  (software, v0.4.0, 2026). https://doi.org/10.5281/zenodo.14767999 · https://github.com/oeg-upm/fair_ontologies
  (its public demo was not reachable in December 2026).
- LinkML, Linked Data Modeling Language. https://linkml.io/
- MLCommons. *Croissant Format Specification*, version 1.0 (2024). https://docs.mlcommons.org/croissant/docs/croissant-spec.html
- OSTrails. *FAIR Testing Interoperability Framework* (FAIR-IF). https://ostrails.eu/fair-if
- Mapping Commons. *SSSOM*, https://mapping-commons.github.io/sssom/ · *FAIR mappings schema*,
  https://mapping-commons.github.io/fair-mappings-schema/
- RSL Technical Steering Committee. *Really Simple Licensing* (RSL) 1.0, Recommendation (2025). https://rslstandard.org/rsl
- Signposting. *FAIR Signposting Profile* and *FAIRiCat*. https://signposting.org/FAIR/ · https://signposting.org/FAIRiCat/
- Solid Community Group. *Solid Protocol*, version 0.11.0 (draft community group report, 2024).
  https://solidproject.org/TR/protocol
- SPII 2A. *Research landscape taxonomy*, draft 0.5. https://surf-ori.github.io/spii-2a-landscape-researcher-journey/taxonomy/
- SPII interoperability team. *Connecting Dutch Open Science Infrastructures: creating a practical pathway to
  interoperability*, working document, version 22 November 2026 (not published).
- W3C. *Linked Data Notifications* (2017). https://www.w3.org/TR/ldn/ · *Activity Streams 2.0* (2017).
  https://www.w3.org/TR/activitystreams-core/ · *ActivityPub* (2018). https://www.w3.org/TR/activitypub/ ·
  *Describing Linked Datasets with the VoID Vocabulary* (2011). https://www.w3.org/TR/void/ ·
  *Shapes Constraint Language* (SHACL, 2017). https://www.w3.org/TR/shacl/ · *Data Quality Vocabulary*
  (2016). https://www.w3.org/TR/vocab-dqv/ · *CSV on the Web* (CSVW). https://csvw.org/
- The other standards named in Part B link to their sources there.
