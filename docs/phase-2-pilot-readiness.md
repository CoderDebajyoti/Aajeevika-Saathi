# Phase 2 pilot readiness

**Readiness:** Partially complete; not approved to start Phase 3  
**Basis:** `data/initial-data-catalog.md` and `data/phase-2-verification-checklist.md`

## Confirmed information

- NSDC describes a Qualification Pack as a set of National Occupational Standards aligned to a job role; NOS specify workplace performance and the knowledge and understanding required.
- The NSDC solar occupational-standards listing identifies SGJ/Q0101, Solar PV Installer (Suryamitra), at NSQF level 4. That same listing carries a warning that training should not be undertaken under the listed occupational standards. **SGJ/Q0101 remains blocked for active training recommendation pending authoritative status/replacement confirmation.**
- NSDC-hosted legacy material identifies SGJ/Q0102 at level 4, and NSDC has a qualification page for ELE/Q5901 at level 4. The materials reviewed do not establish current approved status, version, full competency details, or local batch availability for these leads.
- No provider or currently available program is verified in the catalog.

## Provisional information

- Hindi is proposed as the first interface language; spoken-language preference and comprehension need local confirmation.
- Intended discovery participants include SC community members and should include women, youth, persons with disabilities, and people with low literacy. Exact beneficiary scope depends on approved PM-AJAY GIA project rules.
- Candidate facilitator roles are State/District PM-AJAY staff, approved implementing agency staff, community mobilisers, and provider counsellors. Named responsibilities and decision authority are not confirmed.
- Proposed data ownership roles in the catalog are a working model only. Legal/controller/custodian roles and stewardship arrangements are not approved.
- Eligibility safeguards in the catalog are product design principles, not verified government eligibility criteria.

## Pending decisions

1. Select and approve the pilot district and participating communities.
2. Confirm interface and spoken languages, accessibility needs, and facilitation approach with intended users.
3. Confirm which current PM-AJAY/GIA guideline and approved district project conditions govern the pilot, including the authorized eligibility decision-maker.
4. Resolve current status, version, awarding body, competency detail, and any replacement qualification for each candidate QP. Keep SGJ/Q0101 out of active recommendations until resolved.
5. Identify and verify provider(s), centre(s), authorized courses, and live batches in the selected geography.
6. Approve data controller/custodian, owner/steward assignments, consent, purpose, access, retention/deletion, correction, and grievance processes.
7. Agree freshness policy and operational owners for QP, provider, batch, and scheme-rule records.

## Required stakeholder confirmations

- **PM-AJAY State/District nodal authority:** pilot district, approved project scope, current eligibility rules and source/version, decision authority, provider approval requirements, and escalation/appeal route.
- **Awarding body / relevant Sector Skill Council and NSDC/NSQC source steward:** current QP title/code/level/version/status, retirement or replacement, NOS and competency documents, and authority to deliver/assess.
- **Potential providers:** legal identity, centre details, qualification mapping, authorization, batch dates/seats, language, accessibility, prerequisites, mode, duration, assessment/certification, fees/support, and named contact.
- **Implementing agency and community representatives:** beneficiary journey, preferred languages, acceptable data collection, accessibility, consent comprehension, and correction/grievance route.
- **Project data/privacy authority:** accountable owner, steward, controller/custodian roles, collection purpose, access controls, retention/deletion, security and incident escalation.

## Data collection requirements

- Use `data/schemas/nsqf-qualification.schema.json` for qualification records and `data/schemas/training-provider.schema.json` for provider/program records.
- Complete `data/phase-2-verification-checklist.md` for each record. Keep empty/unconfirmed fields unknown rather than estimating them.
- For qualifications, retain official source, version, status, exact code/level, awarding body, NOS identifiers and source-grounded competency/assessment data.
- For providers/programs, retain identity, district/location, contact, QP references, batch availability, operational details, sources, checker, and last-verified date.
- For eligibility, retain approved rule text/reference, effective date/version, required evidence, authorized decision role, and unknown/review path. Do not collect actual beneficiary data until governance and consent are approved.
- Do not treat prototype opportunity data, projected income, subsidy language, or course cards as evidence of real programs or benefits.

## Risks and dependencies

- **Stale or retired QP:** a listed qualification may be unsuitable for current delivery; SGJ/Q0101 has an explicit warning on its listing. Mitigation: block recommendation and obtain current written/source confirmation.
- **No district selected:** local demand, language, provider, travel, and availability cannot yet be validated.
- **Eligibility misstatement:** provisional product rules could be mistaken for scheme rules. Mitigation: require authoritative rule and named decision authority before eligibility logic or user-facing claims.
- **False availability or funding claims:** no provider/batch is verified. Mitigation: publish only directly confirmed, in-date records; otherwise show no verified availability.
- **Unapproved personal-data governance:** collecting sensitive beneficiary data before roles, purpose, consent, access, and retention are agreed creates avoidable harm and rework.
- **Competency mismatch:** titles and legacy documents do not establish current NOS. Mitigation: source each competency from the current official QP/NOS.

## Conditions required before Phase 3

Phase 3 backend work that stores or acts on pilot data should wait until all of the following are documented:

- district and language decisions have named authority sign-off;
- governing PM-AJAY/GIA eligibility source and decision process are approved;
- at least one qualification intended for the pilot has current status, version, competency and assessment evidence confirmed by authoritative sources; SGJ/Q0101 is either resolved or excluded;
- each pilot provider and batch is verified, including course-to-QP mapping and availability, or the pilot scope explicitly excludes live provider matching;
- data owners/stewards, controller/custodian roles, consent, access, retention/deletion, correction, and grievance requirements are approved;
- verification checklist and freshness/update process have named owners and sign-off evidence.

Until these conditions are met, Phase 2 is **partially complete**. No Phase 3 implementation has been started by this readiness document.
