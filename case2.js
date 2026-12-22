// Case 2 · The LANTERN Signal. Content from the Module 1 facilitator guide and participant handbook (final, 22 Dec 2026).
// Case 2 has its own rubric (six criteria, different from Case 1): guide section 8, verbatim descriptors.
// options: p = points (0/1/2) under that criterion's rubric; exactly one 2 per criterion.

const CASE2 = {
  name: "The LANTERN Signal",
  story: "LANTERN is a fictional regional One Health intelligence platform used by public agencies and publicly funded research networks in several countries. It combines routine human-health notifications, animal-health observations, laboratory metadata and selected environmental indicators. It does not diagnose patients, process specimens or issue legal orders. It generates alerts and resource-planning recommendations for human review.\n\nAt 06:00 on a Monday, the platform vendor deploys a routine model and data-integration update. Within hours, LANTERN links several unrelated human-health and animal-health records into what it labels a single cross-sector event. The records appear to come from different facilities and reporting periods. A later review suggests that old facility identifiers may have been reused, timestamps may have been converted inconsistently, and some records may have been duplicated during migration.\n\nThe platform also recommends that diagnostic supplies be redirected to a regional hub and that certain routine laboratory referrals be prioritised. These are recommendations, not completed movements. Separately, a vendor support account appears in access logs outside the normal support window. The vendor says this may relate to a subcontractor’s maintenance activity, but the access trail is incomplete. A screenshot of the alert has reached a journalist, who asks whether governments are concealing a cross-border biological event.\n\nThe vendor plans to retire the previous model version in 36 hours and asks each national client to accept the update or sign a service-continuity waiver. A regional funder also wants a coordinated status report before renewing support. Turning off the entire platform could disrupt routine surveillance. Leaving all automated recommendations active could spread an unverified signal into public decisions, resource allocation and official communications.",

  criteria: [
    { id: "coord", title: "Joint cross-sector assessment",
      hint: "A platform output is not a government finding. Who validates each data stream, and which forum records the one shared position?",
      rubric: ["Treats platform output as a government finding or lets one sector decide for another.", "Recognises joint assessment but unclear validation/endorsement route.", "Defines who validates each stream and who records the shared government position."] },
    { id: "evidence", title: "Evidence and data lineage",
      hint: "An AI linkage between records is not self-validating. Check each source separately, and preserve the originals, model version and change history first.",
      rubric: ["No source verification or no preserved records.", "Partial data reconciliation or provenance request.", "Independent source validation, model/version/change record and audit trail."] },
    { id: "lead", title: "Mandate allocation",
      hint: "Who leads the public-health assessment, and which bodies hold separate, narrower powers over animal data, the system, personal data and any cyber question?",
      rubric: ["Agencies’ powers are conflated.", "Most actors identified but decision rights remain unclear.", "Lead, sector authorities, system owner, data controller and conditional cyber/data functions are distinct."] },
    { id: "digital", title: "Data-sharing and legal safeguards",
      hint: "Share what each authority needs and no more. Which law actually in force applies, where are the data, and who has had access?",
      rubric: ["Shares all data indiscriminately or blocks all sharing without basis.", "Identifies privacy concerns but no workable route.", "Defines minimum necessary data, lawful basis, access, location and records."] },
    { id: "continuity", title: "Continuity and proportionality",
      hint: "Restrict only what is questionable. What keeps routine surveillance running, what is the fallback, and when can the model come back?",
      rubric: ["Blanket shutdown or unrestricted automated recommendations.", "Some controls but continuity/rollback unclear.", "Restricts disputed model/automated functions while keeping verified routine services operating."] },
    { id: "comms", title: "Written coordination decision",
      hint: "One shared situation report beats separate updates. Who owns each action, by when, and what triggers escalation or restoring the model?",
      rubric: ["No joint record or no owners/deadlines.", "Partial joint note with gaps.", "One situation report, owners, deadlines, triggers and review point."] },
  ],

  bands: [
    [10, "Robust coordination"],
    [7, "Workable with material gaps"],
    [4, "Fragmented response"],
    [0, "Unsafe or legally confused response"],
  ],

  countries: {},
};

const CASE2_QUESTIONS = [
  "Which authority should lead the assessment of the possible public-health event, and which other authorities must participate?",
  "How should human-health, animal-health and environmental signals be independently verified before they are treated as one event?",
  "Who has authority over the AI system, the data architecture, the cybersecurity inquiry and the public-health response? Where do these mandates overlap?",
  "What should be paused immediately: the entire platform, the AI-generated alert, automated resource recommendations, the vendor’s remote access, or some combination?",
  "How can routine surveillance and laboratory reporting continue while the questionable functions are placed under review?",
  "What data may be shared across agencies and borders, under what legal basis and safeguards, and who records the decision?",
  "What evidence would justify a formal cybersecurity incident notification, a public-health emergency declaration or an IHR assessment? What evidence is currently missing?",
  "Who can issue a public statement, and how should uncertainty be communicated without dismissing a potentially important signal?",
  "What conditions must be met before LANTERN’s updated model can be accepted or its recommendations restored?",
  "What written inter-ministerial arrangement is needed so that the next incident does not depend on informal personal contacts?",
];

CASE2.countries.India = {
  code: "2A", title: "The Twin-State Echo",
  scenario: "LANTERN is being piloted in two adjoining states, Assam and Meghalaya, with connections to routine disease-surveillance reporting, selected animal-health feeds and public-health laboratory metadata. Shortly after the update, the dashboard displays a possible cluster spanning districts on both sides of the state boundary. The same facility code appears in a set of human-health notifications and in historical livestock-health reports. The animal-health directorate in one state says that the livestock records relate to an earlier reporting period and may have been re-imported. A State Surveillance Unit says that some human-health entries are duplicated, but cannot yet explain the full alert. The dashboard recommends redirecting diagnostic consumables from two district stores to a central hub. A state-level officer has informally asked facilities to hold routine referrals until the alert is clarified. Another officer wants a public statement describing a possible zoonotic event. At the same time, the vendor’s support account appears in the logs of the platform operator, which is connected to the national surveillance environment. No one can yet tell whether the access was authorised maintenance, a configuration mistake or a security incident.",
  know: [
    "The alert spans two states and combines human-health notifications with animal-health records.",
    "State health officials report possible duplicate notifications; animal-health officials report historical records may have been re-imported.",
    "No laboratory confirmation or exposure event has been reported.",
    "LANTERN’s resource recommendation has not yet been implemented as a national order.",
    "The platform is connected to digital public-health infrastructure; the precise data flows and vendor access permissions are not fully documented.",
  ],
  injects: [
    { time: "T+0", info: "The Assam and Meghalaya surveillance teams disagree about whether the event is epidemiological or a data-migration artefact.", tests: "State-to-state validation and a clear health-sector lead." },
    { time: "T+20", info: "The animal-health feed owner identifies records from a prior reporting period that were mapped to a current facility code after the update.", tests: "One Health coordination across human and animal surveillance." },
    { time: "T+40", info: "The platform operator confirms that a vendor support account accessed diagnostic logs. The vendor claims an approved subcontractor performed maintenance, but the approval record is incomplete.", tests: "Cybersecurity inquiry, evidence preservation and contractual accountability." },
    { time: "T+60", info: "A district store receives an automated request to redirect diagnostic consumables. A journalist asks the Ministry whether an outbreak is being concealed.", tests: "Resource governance and single, evidence-based public communication." },
  ],
  questions: CASE2_QUESTIONS,
  frameworks: [
    { name: "IDSP / NCDC surveillance architecture", core: true },
    { name: "NCDC Public Health Emergency Operations Centre", core: true },
    { name: "NJORT / One Health inter-sectoral response", core: true },
    { name: "CERT-In Directions, 28 April 2022", core: true },
    { name: "DPDP Act 2023 commencement notification", core: true },
    { name: "State Health Departments and State veterinary authorities", core: true },
    { name: "SCOMET / export-control licensing", core: false },
    { name: "IBSC / DBT genetic-engineering approval", core: false },
    { name: "AI policy alone", core: false },
    { name: "National emergency declaration", core: false },
    { name: "Certainty from the vendor", core: false },
  ],
  brief: "NCDC/IDSP, the affected State Health Departments and state veterinary authorities will jointly verify the apparent signal. Human-health records and animal-health records will be reconciled against originating systems; no outbreak is confirmed. The AI-generated event label and automated resource recommendations remain under review, while routine surveillance continues through verified channels. The platform operator will preserve logs and obtain a documented explanation of the vendor access. CERT-In notification will be made if the facts meet the applicable reportable-incident category. A joint health–animal health–digital/cyber decision record will define the authority, actions, deadlines and conditions for restoring the affected functions.",
  options: {
    lead: [
      { t: "NCDC/IDSP leads with the states; veterinary bodies, the platform owner, MeitY (advice only) and CERT-In keep separate roles", p: 2 },
      { t: "NCDC leads the response, with the other agencies helping as and when needed", p: 1 },
      { t: "MeitY leads the whole response, since the problem began with an AI platform update and a digital system", p: 0 },
      { t: "The platform vendor leads, as it understands the model, the data flows and the update best", p: 0 },
    ],
    coord: [
      { t: "States/IDSP validate human records and DAHD/state vets animal records; a time-bound NCDC-led joint cell records one position", p: 2 },
      { t: "NCDC and both states meet to review the LANTERN alert together, without settling who validates which records", p: 1 },
      { t: "Each state and ministry acts on its own findings and sends its own instructions to districts and facilities", p: 0 },
    ],
    evidence: [
      { t: "Reconcile human records via IDSP and livestock records via animal-health authorities separately; preserve originals and model output", p: 2 },
      { t: "Ask the State Surveillance Unit to delete the duplicate human-health entries, then rerun the LANTERN dashboard to see if the cluster remains", p: 1 },
      { t: "Treat the cross-state cluster as confirmed, because the platform independently links human and animal records", p: 0 },
    ],
    digital: [
      { t: "Share only needed fields; map data accessed, location and processors; apply only DPDP provisions in force; CERT-In if covered", p: 2 },
      { t: "Note the privacy risk and ask the vendor what data it saw, without setting a basis for sharing between agencies", p: 1 },
      { t: "Share the full patient line lists with every agency and the vendor to speed up the review", p: 0 },
      { t: "Treat every DPDP Act obligation as already in force and block all data sharing until the review ends", p: 0 },
    ],
    continuity: [
      { t: "Put the AI event label and resource recommendations under review; keep routine IDSP reporting with manual checks; no supply moves without approval", p: 2 },
      { t: "Keep LANTERN running as normal but tell district staff to be careful with what it recommends", p: 1 },
      { t: "Switch off the entire LANTERN platform, including routine reporting, until the vendor ships a fix", p: 0 },
    ],
    comms: [
      { t: "Joint written decision and one situation report: owners, deadlines, escalation triggers, restore conditions; MoHFW speaks", p: 2 },
      { t: "Circulate a short joint note of the meeting, without owners, deadlines or review point", p: 1 },
      { t: "Each agency keeps its own notes, and a possible zoonotic event across Assam and Meghalaya is announced", p: 0 },
    ],
  },
};

CASE2.countries.Kenya = {
  code: "2B", title: "The Cross-County Signal",
  scenario: "LANTERN is used by a small group of county health departments and veterinary offices in a cross-county surveillance pilot. After the update, it links routine respiratory notifications from two county facilities with animal-health observations submitted by county veterinary officers. The dashboard displays a national biosecurity warning and an automated recommendation to pre-position county test kits and supplies, but one county says the human-health records were duplicated during a system migration and another says the livestock observations were never formally confirmed. KNPHI asks for the underlying data so it can assess the signal. The Ministry of Health’s digital-health team says it retains responsibility for health informatics and the platform’s technical administration under the current institutional arrangement. County officials are uncertain whether they should continue submitting records through LANTERN or revert to existing reporting channels. A vendor support account has accessed the regional tenant from outside Kenya, and the vendor says a subcontractor performed routine troubleshooting. The Office of the Data Protection Commissioner has not received a formal incident report because the nature of the access is unclear.",
  know: [
    "KNPHI, established under Legal Notice No. 14 of 2022, has a published mandate covering disease surveillance, early detection of public-health emergencies and coordination of response across national and county levels.",
    "Under current arrangements the Ministry of Health keeps health-informatics and platform-administration functions. How these divide from KNPHI’s surveillance role has not been written down for this platform.",
    "County health and veterinary offices provide local reporting and verification; the national veterinary directorate has animal-health surveillance responsibilities.",
    "No confirmed disease event, laboratory finding, exposure or data breach has been established.",
    "The proposed vendor access may involve personal health data and cross-border processing; exact access and data categories are unknown.",
  ],
  injects: [
    { time: "T+0", info: "KNPHI requests a consolidated dataset, while the Ministry of Health’s digital-health team says the platform’s authoritative record and informatics controls remain with the Ministry.", tests: "KNPHI–MoH mandate and data stewardship." },
    { time: "T+20", info: "County veterinary officers say some animal-health observations are preliminary reports, not confirmed veterinary findings.", tests: "National–county and human–animal verification." },
    { time: "T+40", info: "The vendor confirms an overseas subcontractor had support access, but its contract annex does not identify the country where the support team was located.", tests: "Cross-border data transfer, subcontracting and incident triage." },
    { time: "T+60", info: "A county asks whether to suspend the whole platform. Routine reporting is still functioning through existing health channels.", tests: "Continuity, proportionality and joint public communication." },
  ],
  questions: CASE2_QUESTIONS,
  frameworks: [
    { name: "KNPHI Legal Notice No. 14 of 2022", core: true },
    { name: "Ministry of Health health-informatics functions", core: true },
    { name: "Directorate of Veterinary Services and county veterinary offices", core: true },
    { name: "Data Protection Act 2019 and ODPC 2026 cross-border guidance", core: true },
    { name: "Computer Misuse and Cybercrimes Act 2018 / NC4", core: true },
    { name: "IHR 2005", core: true },
    { name: "KNPHI as sole system owner", core: false },
    { name: "NBA approval", core: false },
    { name: "ODPC as outbreak lead", core: false },
    { name: "NC4 as health incident commander", core: false },
    { name: "Immediate IHR notification", core: false },
  ],
  brief: "KNPHI will coordinate the public-health assessment with the Ministry of Health, county health teams and the national veterinary authority. The Ministry retains the platform/informatics responsibilities under current Ministry of Health arrangements. Human and animal records will be verified separately before being treated as one event. The composite AI alert and automated resource recommendations remain paused, but routine county reporting continues through established channels. The Ministry and vendor will preserve system logs and identify all subcontractor access. ODPC and NC4 engagement will follow the relevant data-protection and cyber incident thresholds. No outbreak or IHR notification is declared on the unverified facts.",
  options: {
    lead: [
      { t: "KNPHI leads the event assessment (LN 14 of 2022); MoH keeps informatics/platform roles; ODPC and NC4 act on their own triggers", p: 2 },
      { t: "KNPHI leads, with the Ministry, counties and other bodies joining as and when needed", p: 1 },
      { t: "Kenya CDC leads under the 2026 CDC Order, including as National IHR Authority", p: 0 },
      { t: "The ODPC leads, since personal health data may have been accessed from outside Kenya", p: 0 },
    ],
    coord: [
      { t: "Joint MoH–KNPHI cell with counties: each stream validated by its owner; written note on record ownership, validation and access", p: 2 },
      { t: "KNPHI and the Ministry talk informally while each county decides how to proceed", p: 1 },
      { t: "Counties each decide whether to keep using LANTERN and send their own reports to whichever body asks", p: 0 },
    ],
    evidence: [
      { t: "Counties verify human records at source; county vets and DVS verify animal reports separately; logs and model version preserved", p: 2 },
      { t: "KNPHI reviews the consolidated LANTERN dataset centrally to find and remove duplicates", p: 1 },
      { t: "Treat the national biosecurity warning as confirmed, because the human and animal data streams point the same way", p: 0 },
    ],
    digital: [
      { t: "Map controller/processor roles, data and foreign access; apply DPA 2019 and ODPC transfer guidance, with a DPIA if required", p: 2 },
      { t: "Ask the vendor which country its subcontractor works from and follow up after the health assessment", p: 1 },
      { t: "Send KNPHI and the vendor the full patient-level dataset so the analysis can be rerun quickly", p: 0 },
    ],
    continuity: [
      { t: "Pause the composite AI warning and resource recommendations; counties keep reporting through existing health channels", p: 2 },
      { t: "Keep the platform fully running and ask counties to double-check before acting on any alert", p: 1 },
      { t: "Suspend the whole platform and all reporting through it across every county, as one county suggests", p: 0 },
    ],
    comms: [
      { t: "One agreed situation report and decision log: owners, deadlines, vendor limits, restore criteria; no outbreak or IHR notice", p: 2 },
      { t: "A short joint note of agreed actions, without owners, deadlines or restore criteria", p: 1 },
      { t: "Publish the national warning and notify WHO now; record decisions once the event is confirmed", p: 0 },
    ],
  },
};

CASE2.countries.Mexico = {
  code: "2C", title: "The Duplicate Corridor",
  scenario: "LANTERN is being used by a state health service as an analytics layer over routine human-health notifications. A separate data connector imports selected animal-health observations from the federal veterinary surveillance system. After the update, the dashboard shows a possible cross-sector cluster around a transport and agricultural corridor and recommends redirecting state laboratory capacity and supplies to the corridor. The Dirección General de Epidemiología (DGE) sees duplicate human-health notifications from two facilities. SENASICA reports that the animal-health observations are still being checked and do not yet meet the threshold for a formal alert. A state official asks whether the Comité Estatal de Vigilancia Epidemiológica should issue an urgent public warning. A federal official asks whether the National Animal Health Emergency Device (DINESA) should be activated. The platform vendor says the model update corrected an earlier undercount, but the audit trail does not show how the correction was made. A third-party support provider had access to a shared analytics environment. A screenshot is circulating in local media, and the state government wants a single federal statement.",
  know: [
    "The human-health signal enters through SINAVE and DGE; state and federal surveillance bodies have established verification and coordination roles.",
    "The animal-health feed is associated with SENASICA’s SIVE system; the animal observations are not yet confirmed.",
    "DINESA is an animal-health emergency mechanism; the facts do not yet establish that its activation threshold is met.",
    "No laboratory confirmation, confirmed outbreak or proven personal-data breach is available.",
    "Public-sector health data, platform integrity and federal/state communications require separate legal and institutional assessment.",
  ],
  injects: [
    { time: "T+0", info: "DGE identifies duplicate notifications and asks the state health service to reconcile records through the established surveillance structure.", tests: "Human-health validation and federal/state roles." },
    { time: "T+20", info: "SENASICA says the animal observations are still under review; a state official nevertheless proposes activating DINESA immediately.", tests: "Parallel human and animal surveillance, and threshold discipline." },
    { time: "T+40", info: "The vendor says a support subcontractor accessed the analytics environment to troubleshoot the data connector, but the state institution cannot locate a complete authorisation record.", tests: "Digital-service governance, logs, contracts and data protection." },
    { time: "T+60", info: "A journalist publishes the alert screenshot and asks whether the federal government is hiding a zoonotic outbreak.", tests: "Single public-information line and evidence-based communication." },
  ],
  questions: CASE2_QUESTIONS,
  frameworks: [
    { name: "SINAVE / DGE / CONAVE / CEVE", core: true },
    { name: "SENASICA / SIVE", core: true },
    { name: "DINESA / GEESA", core: true },
    { name: "Guía Influenza Zoonótica (Secretaría de Salud, 2024)", core: true },
    { name: "2025 General Law on Protection of Personal Data Held by Obligated Subjects", core: true },
    { name: "ATDT and the state’s own digital/IT authority", core: true },
    { name: "CIBIOGEM / LBOGM", core: false },
    { name: "Immediate DINESA activation", core: false },
    { name: "One common surveillance authority", core: false },
    { name: "ATDT as outbreak authority", core: false },
    { name: "A single federal data-protection route for all records", core: false },
  ],
  brief: "The DGE/SINAVE pathway will validate human-health records with the affected state authorities. SENASICA/SIVE will independently assess the animal-health observations and determine whether any veterinary emergency threshold is met. The AI-generated cross-sector linkage will not replace either authoritative record, and DINESA will not be activated solely on the basis of the model score. The platform’s update history, support access and data flows will be preserved and reviewed by the responsible digital and data-protection authorities. One coordinated public statement will report that the signal is under verification and no outbreak has been confirmed.",
  options: {
    lead: [
      { t: "DGE/SINAVE leads human health and SENASICA/SIVE animal health; the state system owner, IT and data bodies act within their roles", p: 2 },
      { t: "The DGE leads the whole response, including the animal-health observations", p: 1 },
      { t: "SENASICA leads the response by activating DINESA straight away across the corridor", p: 0 },
      { t: "ATDT leads, since the problem was triggered by a digital platform update", p: 0 },
    ],
    coord: [
      { t: "Joint Health/DGE–Agriculture/SENASICA–state assessment: each validates its own stream, then one shared situation report", p: 2 },
      { t: "The state health service coordinates informally with its federal contacts as needed", p: 1 },
      { t: "The state committee, SENASICA and the vendor each publish their own assessment of the corridor", p: 0 },
    ],
    evidence: [
      { t: "Facilities reconcile duplicates in SINAVE; SENASICA checks SIVE separately; originals and model change history preserved", p: 2 },
      { t: "The state health service removes the duplicate notifications and reruns the LANTERN dashboard", p: 1 },
      { t: "Accept the vendor’s corrected count as the true number of cases, since the update fixed an undercount", p: 0 },
    ],
    digital: [
      { t: "Map data accessed and who holds it; 2025 public-sector data law for federal records, state guarantee body for state-held ones", p: 2 },
      { t: "Assess every record under the federal 2025 data law, without checking which records are state-held", p: 1 },
      { t: "Give the vendor and its subcontractor full access to all records so they can fix the connector", p: 0 },
    ],
    continuity: [
      { t: "Put the composite alert and resource recommendations under controlled review while SINAVE and SIVE reporting continue", p: 2 },
      { t: "Leave the platform running as it is but add a disclaimer banner to the dashboard", p: 1 },
      { t: "Shut down LANTERN and pause routine surveillance reporting until the vendor review is finished", p: 0 },
    ],
    comms: [
      { t: "Joint written decision: DGE and SENASICA leads, owners, deadlines, review triggers; one health-led statement, no outbreak", p: 2 },
      { t: "A joint note listing the agencies involved, without owners, deadlines or review triggers", p: 1 },
      { t: "Announce DINESA activation for a possible zoonotic outbreak; each agency keeps its own notes", p: 0 },
    ],
  },
};

CASE2.countries["Vietnam"] = {
  code: "2D", title: "The Reassigned Province",
  scenario: "LANTERN is used by a provincial public-health service and a veterinary surveillance unit to support routine early-warning analysis. After the update, the system links human-health notifications with animal-health observations and displays a single high-priority event with an automated recommendation to send provincial rapid-response teams and supplies to the affected commune. The local health department believes the human records may have been duplicated during a data migration. The veterinary office says some animal observations were submitted under an earlier administrative code and may have been mapped to the wrong current locality. The provincial People’s Committee asks the Department of Health for an immediate risk assessment. The Department of Agriculture and Environment says it must first validate the veterinary reports. The platform provider says the AI system has completed its own internal review and should remain active. The Ministry of Science and Technology is asked whether the AI Law requires a national suspension. The Ministry of Public Security is separately asked to investigate possible overseas access to personal data. Each ministry receives a different fragment of the story, and no single inter-ministerial situation report exists.",
  know: [
    "The Ministry of Health and provincial health authorities retain responsibility for public-health surveillance and assessment.",
    "The Ministry of Agriculture and Environment has national veterinary-management responsibilities; provincial veterinary services must validate animal-health data.",
    "The AI Law 134/2025/QH15 makes the Ministry of Science and Technology the lead agency for national AI state management, while other ministries coordinate within their assigned functions.",
    "The Personal Data Protection Law 91/2025/QH15 has been in force since 1 January 2026; the provider’s access and data-transfer arrangements require assessment.",
    "For AI systems already operating before 1 March 2026 in healthcare, the AI Law provides an 18-month transition period, subject to the serious-harm suspension provision. The scenario does not establish that the system must automatically be shut down.",
    "No confirmed outbreak, exposure, laboratory finding or proven data breach exists.",
  ],
  injects: [
    { time: "T+0", info: "The provincial Health Department says the linked human records may be duplicates; the veterinary service says some records use an old administrative code.", tests: "Provincial coordination and human/animal record verification." },
    { time: "T+20", info: "The provider insists that the AI system’s internal validation is sufficient and asks the provincial government to accept the new model version.", tests: "AI provider/deployer accountability and limits of vendor self-assessment." },
    { time: "T+40", info: "The Ministry of Public Security requests information about the possible overseas access, while the Ministry of Science and Technology asks for the model’s technical and change records.", tests: "Separate data/cyber and AI-governance functions; necessary and proportionate information sharing." },
    { time: "T+60", info: "The provincial People’s Committee asks for one recommendation before the next national coordination call; the vendor says the legacy version will be retired in 12 hours.", tests: "Inter-ministerial decision, continuity and escalation." },
  ],
  questions: CASE2_QUESTIONS,
  frameworks: [
    { name: "Ministry of Health and provincial health authorities", core: true },
    { name: "Ministry of Agriculture and Environment / veterinary authorities", core: true },
    { name: "AI Law 134/2025/QH15", core: true },
    { name: "Personal Data Protection Law 91/2025/QH15", core: true },
    { name: "People’s Committees", core: true },
    { name: "Law on Data Security 2026 (effective 1 July 2027)", core: true },
    { name: "Ministry of Science and Technology as sole incident commander", core: false },
    { name: "Automatic suspension under the AI Law", core: false },
    { name: "Ministry of Public Security as epidemiological lead", core: false },
    { name: "Ministry of Agriculture and Environment acting on a human-health alert alone", core: false },
  ],
  brief: "The provincial People’s Committee will convene a joint coordination group. The Ministry of Health/provincial health chain will validate human-health records; the Ministry of Agriculture and Environment/provincial veterinary chain will validate animal-health records; MOST will review AI-system governance under Law 134/2025/QH15; and the Ministry of Public Security’s competent units will assess personal-data and cybersecurity questions under the laws in force. The composite AI alert and automated resource recommendations will remain under controlled review while routine sectoral reporting continues. No outbreak or cyberattack is declared on the current evidence. The decision will account for the AI Law’s transition period and the future effective date of the Data Security Law.",
  options: {
    lead: [
      { t: "Department of Health leads human assessment and the provincial veterinary authority animal checks; MOST on AI assurance, MPS on data/cyber", p: 2 },
      { t: "The Department of Health leads, with the other agencies joining when they are asked to", p: 1 },
      { t: "The Ministry of Science and Technology leads as incident commander under the AI Law", p: 0 },
      { t: "The Ministry of Public Security leads, because overseas access to personal data is suspected", p: 0 },
    ],
    coord: [
      { t: "People’s Committee convenes a time-limited group; Health and veterinary chains validate their own records; one verified report", p: 2 },
      { t: "Each ministry emails the fragment it holds to the others and waits for replies", p: 1 },
      { t: "Each ministry acts on the fragment of the story it received, without a joint report", p: 0 },
    ],
    evidence: [
      { t: "Health and the veterinary chain verify human and animal records (incl. old codes) separately; provider hands over change records", p: 2 },
      { t: "Ask the provider to rerun its internal validation on the linked human and animal records", p: 1 },
      { t: "Accept the provider’s internal review that the high-priority event is valid and act on it", p: 0 },
    ],
    digital: [
      { t: "Share only what each body needs; MPS assesses overseas access under Law 91/2025; Data Security Law not in force until July 2027", p: 2 },
      { t: "Collect the provider’s logs now and decide later which law applies to the overseas access", p: 1 },
      { t: "Apply the 2026 Law on Data Security now and declare the overseas access a data breach", p: 0 },
    ],
    continuity: [
      { t: "Pause the composite alert and resource recommendations via the system owner; keep routine reporting and a legacy or manual fallback", p: 2 },
      { t: "Accept the new model version before the 12-hour deadline and tell staff to double-check its outputs", p: 1 },
      { t: "Suspend the system nationwide, since the AI Law requires shutdown after a serious anomaly", p: 0 },
    ],
    comms: [
      { t: "Joint written decision and one situation report: owners, deadlines, restore or suspension conditions; health-led statement", p: 2 },
      { t: "A joint note naming the agencies involved, without owners, deadlines or review point", p: 1 },
      { t: "Announce an outbreak and an overseas cyberattack; each ministry records its own actions", p: 0 },
    ],
  },
};
