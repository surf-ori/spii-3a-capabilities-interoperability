# SPII Practical Interoperability Guidelines

**Deliverable 3A of SPII · Draft 0.1 · 8 December 2026**

> **Status: draft for discussion in the SPII working group.** Nothing here is agreed yet. The
> requirements are proposals, the open questions are real, and the text was drafted with AI
> assistance (Claude) from notes by Maurice Vanderfeesten (SURF) and a meeting with the
> GORC/MaLDReTH task force on 8 December 2026. Give feedback through the
> [issue tracker](https://github.com/surf-ori/spii-3a-capabilities-interoperability/issues).

The key words MUST, SHOULD and MAY are to be read as in RFC 2119: MUST is required to join the
network of tools, SHOULD is strongly recommended, MAY is optional.

## 1. Goal: a frictionless researcher journey

A researcher's work passes through many tools: from a data management plan to storage, from
analysis to a repository, from a publication platform to a review service. Today each step is a
seam. The researcher downloads the output of one tool to a laptop, uploads it again in the next,
signs in again and types the same metadata into yet another form.

These guidelines aim to make the tools in the research lifecycle work together so that the
researcher can go from one tool to the next without friction. At every seam between two tools,
three things should carry over:

1. **The researcher.** It is possible to go straight from one service to the next, from where the
   researcher is, to where the work continues.
2. **Access.** After the switch, the researcher is still signed in and has the rights needed.
3. **The research object and its metadata.** What the previous service holds comes along, or is
   available to the next service by reference: no download and upload, no form filled in twice.

Two examples:

- **From plan to storage.** After filling in a data management plan, the researcher moves to a
  data storage service that already knows the project, the expected data and the agreed licence
  and retention period from the plan.
- **From publication to review.** From a publication service, the researcher (or editor) opens a
  review service, which reviews the publication without anyone downloading and uploading it.

To give "mix and match" of services along the researcher's journey a real meaning, the tools need
three things, each the subject of one guideline below:

| | Guideline | In short |
|---|---|---|
| G1 | **Decentralised tool discovery** (mesh discovery) | Every tool says, in a machine-readable way and at a known place, which interfaces it offers and which tools it exchanges data with. |
| G2 | **Tool and service description** | Every tool describes itself in the EOSC service catalogue format, placed on the SPII research landscape. |
| G3 | **Open data contracts** (mesh data exchange) | Every exchange between tools is written down in an open data contract (Open Data Contract Standard). |

Access is not a guideline of its own here, but runs through all three (see section 6).

## 2. Terms

- **Tool, service, infrastructure.** Used loosely in this draft. Following the EOSC service
  catalogue, a service is "not software, but rather software in execution": an instance someone
  runs, with an address.
- **Research object.** An output of the research process that can also be the input of a later
  process (GORC International Model v1.1): publications and research documentation, research
  data, research software, semantic objects, collections. See the
  [research object types](https://surf-ori.github.io/spii-2a-landscape-researcher-journey/taxonomy/)
  of SPII 2A.
- **Research activity.** A stage on the SPII research landscape (2A): the twelve MaLDReTH stages, read
  for research objects, plus Assessment. Under each stage sit tool classes from PRISM, the earlier SPII
  activities (such as Review under Publish) and the EOSC service classification.
- **Interaction.** An exchange between a source tool and a target tool, of a given interaction
  type, at a given stage of the lifecycle. This follows PRISM (MaLDReTH II), which records
  interactions between tool instances, peer to peer.
- **Interaction type.** The 11 types of PRISM: API Integration, Data Exchange, Metadata Exchange,
  File Format Conversion, Workflow Integration, Plugin/Extension, Direct Database Connection, Web
  Service, Command Line Interface, Import/Export, Other. In the PRISM presentation of October
  2026, these are split into *primary* interoperability (a direct method, such as API
  integration, data exchange, metadata exchange or file format conversion) and *secondary*
  interoperability (the methods or tools that allow it to happen: plugins, user interfaces,
  authentication).
- **Mesh.** A network of tools without a central hub: each tool publishes what it offers and whom
  it works with, and the network is the sum of these statements.

## 3. Principles behind the guidelines

1. **Build on existing standards.** Every requirement reuses an existing standard (Signposting,
   well-known URIs, the EOSC service profile, ODCS, OpenID Connect) and adds only what is missing.
2. **Decentralised first.** A tool states its own capabilities at its own address; catalogues and
   registries harvest these statements, they do not replace them.
3. **Machine-readable and human-readable.** Every statement exists for both: a page for people,
   a linked file for machines.
4. **Consumer first.** An exchange is designed from what the next tool needs (as in the DURF
   data-mesh approach).
5. **Open by default, closed where needed.** The guidelines do not require open data. A closed or
   partly open service can follow them too, and say who may use an interface.
6. **Small steps.** Each guideline has a minimum (level 1) and a fuller form (level 2), so a tool
   can start small.

## 4. G1. Decentralised tool discovery (mesh discovery)

**Aim.** A tool, or a researcher's agent, can find out from another tool's address alone what that
tool offers, and which other tools it works with, without a central registry.

### Requirements

- **G1.1 API catalogue (MUST).** A tool MUST publish a catalogue of its machine interfaces at
  `/.well-known/api-catalog` on its domain, as a Link Set (`application/linkset+json`, RFC 9264),
  following RFC 9727. Per interface, the catalogue gives its human-readable documentation
  (`service-doc`), its machine-readable description such as an OpenAPI document (`service-desc`)
  and, where available, its status or metadata endpoint (`service-meta`). This is exactly the
  pattern that FAIRiCat (FAIR Interoperability Catalogue) of the Signposting community defines
  for repositories (OAI-PMH, SPARQL, sitemaps).
- **G1.2 Service description (MUST).** A tool MUST publish its service description (G2) at a
  stable address and link to it from the API catalogue and from its home page with a `describedby`
  link (HTTP Link header or HTML `<link>`).
- **G1.3 Signposting on research objects (SHOULD).** Landing pages of research objects that a tool
  holds SHOULD carry FAIR Signposting (level 1, preferably level 2): `cite-as`, `describedby`,
  `item`, `license`, `type`, `author`, and a `linkset` at level 2. This lets the next tool fetch
  the object and its metadata by following links: a deep link replaces download and upload.
- **G1.4 Interoperability partners (SHOULD).** A tool SHOULD list, next to its own interfaces,
  the data contracts (G3) it offers and the ones it consumes, with the tools at the other end.
  These links make the mesh visible: from any tool you can follow them to the next.
- **G1.5 Routing tables (MAY).** A tool MAY keep a table of compatible services by harvesting the
  catalogues of its partners at regular intervals (the EOSC EU Node harvests service catalogues
  monthly). When a tool starts to use another tool's contract, it SHOULD add the link in its own
  catalogue, so that links become bi-directional. A tool MAY announce the new relation to its
  partner with a notification (for example COAR Notify's *Announce Relationship*, built on W3C
  Linked Data Notifications).

### Gaps and open questions

- Neither FAIR Signposting nor FAIRiCat has a link relation that points from one service to
  another service it exchanges data with. Which relation (or profile) do we use for G1.4? Options:
  an `item` in the Link Set with a `profile` for data contracts, or a new relation proposed to the
  Signposting community.
- Is `/.well-known/api-catalog` enough, or do we also need a well-known location for the service
  description itself? No EOSC well-known URI for services was found.

## 5. G2. Tool and service description

**Aim.** Every tool describes itself once, in the format EOSC already uses, so that it can be
listed in the service catalogues of the EOSC Nodes and placed on the SPII research landscape.

### Requirements

- **G2.1 EOSC service profile (MUST).** A tool MUST describe itself as an EOSC Service Bundle
  (`{id, service}`, [EOSC service catalogue specifications](https://github.com/EOSC-Lot-1/eosc-service-catalogues-specs/tree/v2.0.0),
  v2.0.0), with at least the fields that are required there: id, name, webpage, description,
  scientific domains, categories, target users, language availabilities, technology readiness
  level (TRL) and order type.
- **G2.2 Service classification (MUST).** The description MUST classify the service with the
  EOSC SERVICE_CLASSIFICATION vocabulary (for example Publishing & Discovery, Data Processing &
  Analysis, Storage Services). The SPII 2A taxonomy has a crosswalk from these classes to the
  research landscape.
- **G2.3 Place on the landscape (SHOULD).** The description SHOULD say which research object types
  the tool serves and which research activities it supports, with the ids of the SPII 2A taxonomy
  (for example `…/research-object-type#software` and `…/research-landscape#publish`). Whoever
  maps a tool first says which research object types it is meant for.
- **G2.4 Machine interfaces (SHOULD).** The EOSC service profile has no fields for machine
  interfaces or protocols. Until it does, the description SHOULD link to the API catalogue (G1.1)
  and the data contracts (G3).
- **G2.5 Registration (SHOULD).** A tool SHOULD be registered in the service catalogue of an EOSC
  Node (for the Netherlands: a national catalogue, to be decided), from which the EOSC EU Node
  Resource Catalogue harvests it.

### Gaps and open questions

- Where do the SPII extensions (research object types, landscape activities, interfaces, data
  contracts) go in the EOSC profile? As tags, as alternative identifiers, or as a proposed
  extension of the specification?
- Which Dutch service catalogue does the registration (G2.5)?

## 6. G3. Open data contracts (mesh data exchange)

**Aim.** Every exchange between two tools is written down, in a standard format, as a promise by
the tool that delivers: which research objects, in which format and schema, at which endpoint,
with which access, under which licence, how fresh and how complete, and how you can check it. The
receiving tool builds against the contract, not against whatever it happened to find.

This follows data-mesh principles, as the DURF project
([data mesh architecture](https://durf-project.github.io/durf-data-mesh-architecture/), draft) and
the ORI data engineers at SURF ([ori-data-mesh-architecture](https://github.com/surf-ori/ori-data-mesh-architecture))
already apply them: data products with an owner, data contracts in the Open Data Contract Standard,
federated governance, and contracts designed from the consumer.

### Requirements

- **G3.1 A contract per exchange (MUST).** For every exchange a tool offers to other tools, it MUST
  publish a data contract in the [Open Data Contract Standard](https://github.com/bitol-io/open-data-contract-standard)
  (ODCS, Bitol, LF AI & Data; current version 3.2.0, September 2026), and link it from its API
  catalogue (G1.4).
- **G3.2 Contents (MUST).** The contract MUST state at least the following. In brackets, the ODCS
  section where it goes.
  - the research object type exchanged, as a 2A taxonomy id (Fundamentals, Authoritative
    Definitions);
  - the interaction type, one of PRISM's 11 types (Custom & Other Properties);
  - the research activities before and after the exchange, as 2A taxonomy ids (Custom & Other
    Properties);
  - the format and data schema (Schema);
  - the endpoint (Infrastructures & Servers);
  - the access method and the rights needed (Roles; see section 7);
  - the licence and terms of use (Fundamentals; Pricing where relevant);
  - quality, completeness and freshness (Data Quality; Service-Level Agreement);
  - who owns the contract and how to reach them (Team; Support & Communication Channels);
  - the version, and how changes and deprecation are handled (Fundamentals).
- **G3.3 Consumer first (SHOULD).** A contract SHOULD be designed with the tools that consume it,
  starting from what they need.
- **G3.4 Testable (SHOULD).** A contract SHOULD be checked automatically, for example with the
  Data Contract CLI, which DURF uses to lint its contracts.
- **G3.5 Existing standards inside the contract (SHOULD).** Where a community standard for the
  exchange exists, the contract SHOULD point to it rather than define its own schema: for example
  the RDA DMP Common Standard for machine-actionable DMPs, RO-Crate for packaging a research
  object with its metadata, COAR Notify for the hand-over between a repository and a review
  service.

### Gaps and open questions

- ODCS is designed for tabular data products. Does it fit exchanges such as "send this
  publication to a review service", or do we describe those with an ODCS contract that points to
  COAR Notify?
- Which ODCS custom properties does SPII define (research object type, interaction type,
  activities), and under which names?

## 7. Access across the seam

When the researcher moves from one tool to the next, access should come along. Tools that join
the network:

- **MUST** support federated sign-in with OpenID Connect / OAuth2, in line with the
  [EOSC AAI Architecture 2025](https://doi.org/10.5281/zenodo.15388270), so that the researcher
  signs in once (for example via SURFconext or eduGAIN);
- **SHOULD** let one tool act on the researcher's behalf at the next tool with a scoped token, for
  the rights that the data contract (G3.2) names, instead of asking the researcher to copy files;
- **SHOULD** say in the data contract which access applies (open, after sign-in, after approval).

## 8. Worked examples

**Plan → store.** A DMP tool publishes a contract "machine-actionable DMP" (RDA DMP Common
Standard, research object type: project/data; interaction type: Metadata Exchange; from Plan to
Store). A storage service consumes it: when the researcher moves to storage, the project, the
expected datasets, the licence and the retention period are already filled in. Both tools list the
other in their API catalogue.

**Publish → review.** A repository publishes a contract "request review" that points to COAR
Notify's *Request Review* pattern (research object type: publication; interaction type: Web
Service; from Publish to Review). The review service fetches the publication by following the
Signposting links on its landing page (G1.3), and announces the finished review back with
*Announce Review*.

## 9. Where we start: what tools offer today

The dataset of Open Science components in the Netherlands (Bey, 2026, v0.1) lists 112 components.
For 39 of them it records integration points. The most frequent are REST (11), JSON (9), OAI-PMH
(7), JSON-LD (7), RDF (7) and XML (5), with OpenID Connect (3) and SAML (1) for access and Linked
Data Notifications (1) for notifications. None mentions Signposting, an API catalogue or data
contracts. The guidelines therefore ask for something new, and should come with examples and
help.

## 10. Relation to the other SPII deliverables

- **1A/1B, Values and Principles.** The guidelines put the POSI and SPII principles into practice
  for interoperability, in particular the researcher-centric principle of a seamless user
  experience.
- **2A, Landscape.** The research object types, research activities and the EOSC crosswalk come
  from the 2A taxonomy. The interaction types come from PRISM (MaLDReTH II).
- **2B, Mapping.** The API catalogues and contracts of G1 and G3 make it possible to map the
  connections between infrastructures automatically.
- **3B, Interoperability Assessment Tool.** Each requirement (G1.1 to G3.5, and section 7) is
  written so that 3B can check it, ideally automatically from the tool's address.

## 11. Open questions for the working group

1. Which link relation or profile do we use to point from a tool to its partner tools (G1.4)?
2. Do we need a well-known location for the service description itself (G1, G2)?
3. Where do the SPII fields go in the EOSC service profile (G2), and do we propose an extension to
   the EOSC specification?
4. Which controlled vocabulary for research object types do we adopt (GORC, SKG-IF, OpenAIRE
   Graph, CERIF or an EOSC list)?
5. Does ODCS fit non-tabular hand-overs, or do we combine it with COAR Notify and RO-Crate (G3)?
6. What are level 1 and level 2 for each guideline?
7. Which Dutch catalogue registers the services (G2.5), and who maintains the guidelines?

## References

- Bey, T. (2026). *Open Science components in the Netherlands digital research ecosystem*
  (Version 0.1) [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.20509749
- Bitol (LF AI & Data). *Open Data Contract Standard* (ODCS), v3.2.0.
  https://github.com/bitol-io/open-data-contract-standard
- COAR. *COAR Notify*, specification 1.0.1. https://coar-notify.net/specification/1.0.1/
- DURF project. *Data governance for a federated repository ecosystem* (draft).
  https://durf-project.github.io/durf-data-mesh-architecture/
- EOSC AAI Architecture 2025. Zenodo. https://doi.org/10.5281/zenodo.15388270
- EOSC service catalogue specifications, v2.0.0.
  https://github.com/EOSC-Lot-1/eosc-service-catalogues-specs/tree/v2.0.0
- GORC International Model, version 1.1 (RDA, 2024). https://doi.org/10.15497/RDA00119
- Manghi, P., & Bloisi, G. (2026). *Registration of EOSC Service Catalogues in the EOSC EU Node*
  (Version 7.2). Zenodo. https://doi.org/10.5281/zenodo.23494460
- PRISM, Platform for Research Infrastructure Synergy Mapping (MaLDReTH II). The split into primary
  and secondary interoperability is from the PRISM presentation at *FAIR data without borders*
  (Groningen, 20 October 2026).
  https://github.com/adammoore/maldreth-infrastructure-interactions
- RDA DMP Common Standard for machine-actionable data management plans.
  https://doi.org/10.15497/rda00039
- RFC 9264 (Linkset). https://www.rfc-editor.org/rfc/rfc9264
- RFC 9727, *api-catalog: A Well-Known URI and Link Relation to Help Discovery of APIs*.
  https://www.rfc-editor.org/rfc/rfc9727
- RO-Crate, version 1.3.0. https://doi.org/10.5281/zenodo.20720080
- Signposting. *FAIR Signposting Profile* and *FAIRiCat*. https://signposting.org/FAIR/ ·
  https://signposting.org/FAIRiCat/
- SPII 2A. *Research landscape taxonomy*, draft 0.2.
  https://surf-ori.github.io/spii-2a-landscape-researcher-journey/taxonomy/
