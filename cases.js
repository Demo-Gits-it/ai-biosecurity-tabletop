// Case 1 content, taken from the Case 1 facilitator document.
// core: true  = framework the facilitator solution relies on
// core: false = distractor ("red herring"); never shown to the player as such.
// shortcut: where the document lists one instrument as both core and distractor,
// the core-table entry wins (see notes in the project README / chat).

const CONCEPTS = [
  { id: "lead",   title: "Lead authority",
    hint: "Ask who holds the statutory power for this specific trigger, not who is most senior, most interested or most vocal." },
  { id: "bounds", title: "Jurisdictional boundaries",
    hint: "A law is not relevant because it contains the words “bio”, “AI” or “security”. Name the legal trigger, and note what each instrument does not prove." },
  { id: "action", title: "Immediate protective action",
    hint: "Think proportionate: pause or verify the affected step. Neither maximal escalation nor business as usual." },
  { id: "coord",  title: "Coordination and escalation",
    hint: "Use the established route rather than a parallel one, and escalate only when verified facts meet the threshold." },
  { id: "ai",     title: "AI governance",
    hint: "An AI output is a signal for human review, not evidence or a legal decision. Which framework covers accountability for the tool?" },
  { id: "docs",   title: "Documentation and communication",
    hint: "Record what is established and what is not. Any public statement should separate a signal under review from a confirmed event." },
];

const CASES = {
  India: {
    code: "1A", title: "The 72-hour research shipment",
    scenario: "A publicly funded Indian research institute has agreed to send a small reference-material package to a university partner overseas. The material description in the export application appears to match a biological entry in SCOMET Category 2. For the purpose of this exercise, assume the technical classification has been provisionally confirmed as a listed Category 2 item; participants must still verify the exact current entry and its conditions. The accompanying AI-enabled analysis application is described as “research software”. The application package does not explain whether the software is bundled with the physical shipment, remotely accessed, or separately transferred. The end-user certificate names the university but does not clearly identify the final research group or downstream use. The shipment has not left India. A commercial officer asks DGFT to “clear it as a routine academic transfer” because the partner is publicly funded and the deadline is in 72 hours.",
    know: [
      "No material has been dispatched and no person has been exposed.",
      "The physical material is provisionally within SCOMET Category 2 for exercise purposes.",
      "The AI software classification is unresolved. The fact that it is AI-enabled or used in biological research does not by itself establish that it is controlled.",
      "The application contains incomplete end-user and end-use information.",
      "The institute’s Institutional Biosafety Committee has approved the domestic research project, but that approval is not an export authorisation.",
    ],
    questions: [
      "Who is the licensing authority for the assumed Category 2 item, and what role does DGFT’s IMWG play?",
      "What must be classified separately: the physical material, software, technical data, remote access and any bundled documentation?",
      "What end-user/end-use information is missing, and who should obtain it?",
      "Which agencies should be consulted, and what would justify additional technical input from biosafety or AI specialists?",
      "What can be decided within the 72-hour window, and what must wait for the required process?",
    ],
    frameworks: [
      { name: "Foreign Trade Policy 2023; ITC(HS) Schedule 2, Appendix 3 (SCOMET List)", core: true },
      { name: "Handbook of Procedures 2023, Chapter 10, para 10.06, as amended", core: true },
      { name: "Foreign Trade (Development and Regulation) Act 1992 and applicable rules", core: true },
      { name: "DGFT as licensing authority for Category 2; IMWG inter-ministerial scrutiny", core: true },
      { name: "Environment (Protection) Act 1986; Rules 1989; relevant DBT/RCGM/IBSC framework", core: true },
      { name: "MoHFW/ICMR screening (SCRP or HMSC) and the Biological Diversity Act 2002", core: true },
      { name: "Australia Group (India a member since 2018), UNSCR 1540 and BWC obligations", core: true },
      { name: "India AI Governance Guidelines (MeitY, 5 Nov 2025)", core: false },
      { name: "Digital Personal Data Protection Act 2023", core: false },
      { name: "Chemical Weapons Convention / National Authority CWC", core: false },
      { name: "Generic cybersecurity policy", core: false },
    ],
    brief: "The shipment remains on hold pending completion of SCOMET classification and licensing. DGFT is the competent licensing authority for the stipulated Category 2 item and will process the application through the applicable IMWG procedure. The AI software and associated intangible transfers will be classified independently against the current control list. The institute’s biosafety approval is supporting context, not export permission. The applicant must provide complete end-user/end-use information before a decision is issued.",
  },

  Kenya: {
    code: "1B", title: "The unexplained surveillance alert",
    scenario: "A county public-health team uses a new AI-assisted dashboard to review routine respiratory-disease notifications. On Monday morning, the dashboard flags a possible increase across two facilities. The alert is circulated informally as a “possible emerging biological threat”. Initial review shows that several records may have been duplicated during a software update. Two patients are being assessed through ordinary clinical pathways; no unusual laboratory finding has been reported, and no exposure event is known. The dashboard vendor is hosted outside Kenya and the system contains patient-level data. A county official asks the national government to announce an outbreak immediately.",
    know: [
      "The alert is algorithm-generated and not yet epidemiologically validated.",
      "There is a plausible data-quality explanation; there is no confirmed outbreak or laboratory signal.",
      "The system contains identifiable health data and the vendor is an external service provider.",
      "The Kenya National Public Health Institute (KNPHI), established under Legal Notice No. 14 of 2022 and formally launched in 2025, provides a national platform for disease surveillance, public-health research, policy coordination and emergency response. The precise operational ownership of the health-informatics platform and authoritative data record must be verified from current Ministry of Health and KNPHI arrangements.",
      "The scenario does not involve a genetically modified organism, export of a controlled item, or a confirmed laboratory biosecurity incident.",
    ],
    questions: [
      "Who validates the signal and coordinates national/county surveillance?",
      "What is the threshold for escalating to a formal public-health event or IHR assessment?",
      "How should the Ministry of Health, KNPHI and county authorities coordinate platform ownership, surveillance validation and the authoritative national record?",
      "What controls are needed for access to patient-level data and the external vendor?",
      "What public statement is proportionate before the signal is validated?",
    ],
    frameworks: [
      { name: "KNPHI, established under Legal Notice No. 14 of 2022; proposed Kenya CDC Order 2026 (draft only)", core: true },
      { name: "Public Health Act (Cap. 242) and applicable surveillance rules / reporting procedures", core: true },
      { name: "International Health Regulations (2005) and Kenya’s National IHR Focal Point arrangements", core: true },
      { name: "Data Protection Act 2019 and applicable regulations", core: true },
      { name: "Kenya National AI Strategy 2025–2030", core: true },
      { name: "KNPHI–Ministry of Health–county surveillance and laboratory referral arrangements", core: true },
      { name: "Biosafety Act 2009 and NBA regulations", core: false },
      { name: "Strategic trade-control development/consultations", core: false },
      { name: "Cybersecurity Strategy 2022–2027", core: false },
      { name: "BWC treaty framework", core: false },
    ],
    brief: "The alert is being treated as an unverified surveillance signal, not a confirmed outbreak. The county team will reconcile source records and case definitions; KNPHI and the Ministry of Health will confirm the operational lead for analytics and surveillance data; laboratory referral will follow established criteria; patient data access will be restricted and reviewed under the Data Protection Act; and any IHR escalation will be based on verified facts.",
  },

  Mexico: {
    code: "1C", title: "The duplicated cluster report",
    scenario: "A state health service uses an AI-enabled analytics tool to summarise routine notifications submitted to the national epidemiological surveillance system. The tool flags a sudden rise in a respiratory syndrome in one metropolitan area. A preliminary check finds that two hospital systems have submitted overlapping records using different local identifiers. The apparent rise may therefore be a duplicate-counting artefact. No unusual laboratory result or unusual clinical severity has been reported. A state-level communications officer wants to issue a public alert and asks whether CIBIOGEM should be convened because the dashboard uses “biotechnology-grade” analytics.",
    know: [
      "The alert concerns routine disease surveillance, not a genetically modified organism or a biological-material transfer.",
      "The apparent increase may be explained by duplicate records; source validation has not been completed.",
      "The General Health Law assigns the federal health authority a role in operating the National Epidemiological Surveillance System and provides for federal/state surveillance and control responsibilities.",
      "The AI tool is a decision-support system. No evidence of malicious access, model tampering or cyber compromise has been provided.",
    ],
    questions: [
      "Which health authority owns the surveillance decision and how should state and federal responsibilities be coordinated?",
      "What validation is required before classifying this as a real increase?",
      "Does CIBIOGEM have a role in this incident? Explain the legal trigger.",
      "What is the appropriate role of the AI tool and its supplier?",
      "What should be communicated publicly while the alert is being checked?",
    ],
    frameworks: [
      { name: "General Health Law (Ley General de Salud), including epidemiological surveillance provisions", core: true },
      { name: "NOM-017-SSA2-2012, for epidemiological surveillance, and current implementing procedures", core: true },
      { name: "National Epidemiological Surveillance System (SINAVE) and relevant surveillance committees / channels", core: true },
      { name: "Applicable federal/state public-sector personal-data protection law and health-data rules", core: true },
      { name: "Applicable AI governance guidance / 2026 federal AI principles, if adopted by the institution", core: true },
      { name: "Federal/state health authority coordination", core: true },
      { name: "LBOGM and CIBIOGEM", core: false },
      { name: "Strategic export-control agreements for dual-use software/technology", core: false },
      { name: "CIBIOGEM’s 2026–2030 biosecurity/biotechnology programme", core: false },
      { name: "Cybercrime/cybersecurity law", core: false },
    ],
    brief: "The signal is an unverified analytics alert. The state health service will reconcile records and validate the case definition through the established surveillance system, coordinating with federal health authorities under the General Health Law and applicable surveillance standard. CIBIOGEM is not engaged because no GMO activity is involved. The tool’s output and limitations will be documented, patient data access restricted, and any public communication will distinguish a signal under review from a confirmed event.",
  },

  "Vietnam": {
    code: "1D", title: "The sample-record mismatch",
    scenario: "A provincial public-health laboratory receives a routine respiratory specimen for diagnostic testing. Before processing begins, a laboratory worker notices that the paper submission form and the AI-assisted laboratory information system assign different risk classifications to the same specimen. The system’s latest update has also changed the way it displays one category label. The specimen remains secured, no exposure has occurred, and there is no indication of an unusual disease event. The laboratory manager asks whether the new national AI Law means the Ministry of Science and Technology should take over the incident.",
    know: [
      "The mismatch is detected before processing and there has been no exposure or release.",
      "The specimen is a routine clinical sample; the actual classification must be confirmed from authoritative clinical and laboratory information.",
      "The Law on Disease Prevention 114/2025/QH15 and Decree 165/2026/ND-CP form the current disease-prevention and laboratory-biosafety framework as at 18 December 2026. Decree 165 repealed Decree 103/2016/ND-CP from 1 July 2026, while specified conditions and procedures from Decree 103 continue under transitional provisions through 30 June 2027. The Law on AI 134/2025/QH15 has been in force since 1 March 2026.",
      "No export, transit, re-export or strategic-trade transaction is taking place.",
    ],
    questions: [
      "Who has immediate responsibility for the laboratory safety decision?",
      "How should the discrepancy be resolved and documented before work proceeds?",
      "When should the provincial or national health authority be notified?",
      "What does the AI Law add, and what remains a Ministry of Health/laboratory biosafety matter?",
      "Does Decree 259/2025 on strategic trade control apply to this domestic incident?",
    ],
    frameworks: [
      { name: "Decree 165/2026/ND-CP on laboratory biosafety; selected Decree 103 provisions transitional to 30 June 2027", core: true },
      { name: "Law on Disease Prevention 114/2025/QH15, effective 1 July 2026", core: true },
      { name: "Circular 33/2026/TT-BYT (micro-organism risk groups and laboratory biosafety levels)", core: true },
      { name: "Law on AI 134/2025/QH15, effective 1 March 2026", core: true },
      { name: "Ministry of Health laboratory rules, facility SOPs and biosafety officer / facility management chain", core: true },
      { name: "Applicable personal-data and health-data protection requirements", core: true },
      { name: "Decree 259/2025/ND-CP on strategic trade control", core: true },
      { name: "National AI Strategy 2021", core: false },
      { name: "International Health Regulations (2005)", core: false },
      { name: "GMO-specific biosafety provisions", core: false },
    ],
    brief: "The specimen will not be processed until the record discrepancy and classification are verified under the laboratory’s approved biosafety procedures, Law 114/2025/QH15 and Decree 165/2026/ND-CP. Any transitional Decree 103 requirement must be identified specifically. The Ministry of Health/provincial health chain retains responsibility for laboratory safety and any disease notification. The AI system owner will provide change and validation records; the AI Law informs accountability and oversight of the software but does not replace the laboratory safety chain. Decree 259/2025 is not engaged because no strategic-trade transaction is occurring.",
  },
};

// ---- Scoring ----
// Rubric descriptors per criterion, indexed by points (0, 1, 2).
// Aligned with the facilitator guide's Case 1 rubric (section 8). "bounds" has no
// direct counterpart there (the guide's sixth criterion, T+20 reassessment, is not
// played on the site), so it keeps its own descriptors.
const RUBRIC = {
  lead:   ["Wrong lead or no legal trigger", "Names the lead but conflates supporting roles, or only after prompting", "Identifies one primary decision-maker and explains the statutory/procedural trigger"],
  bounds: ["Conflates unrelated regimes", "Recognises one boundary", "Separates all relevant and non-relevant frameworks accurately"],
  action: ["Allows irreversible action on unverified information or orders blanket shutdown", "Identifies a pause but unclear scope or review point", "Pauses only the immediate risky action and preserves lawful routine work"],
  coord:  ["Refers indiscriminately or misses a clear trigger", "Some referrals are relevant but triggers unclear", "Secondary referral is conditional on a stated legal/factual trigger"],
  ai:     ["Treats AI output as authority or ignores system implications", "Notes an AI issue but cannot explain its decision relevance", "Recognises the relevant AI/digital issue and its limit"],
  docs:   ["No record or premature public claim", "Partial record or vague internal message", "Written decision, source/legal basis, owner, deadline, reassessment time and measured communication"],
};

const BANDS = [
  [10, "Robust"],
  [7, "Workable but with material gaps"],
  [4, "Fragmented response"],
  [0, "Unsafe or legally confused response"],
];

// Answer options per country and criterion. p = points under the rubric.
// Each criterion has exactly one 2-point option.
const OPTIONS = {
  India: {
    lead: [
      { t: "DGFT, as SCOMET licensing authority for the Category 2 item, processing the case through IMWG scrutiny", p: 2 },
      { t: "DGFT, because the export application was submitted to it", p: 1 },
      { t: "The Institutional Biosafety Committee, since it has already approved the research project", p: 0 },
      { t: "The National Authority CWC, as a member agency of the IMWG with non-proliferation expertise", p: 0 },
    ],
    bounds: [
      { t: "The 2025 SCOMET list and FT(D&R) Act decide the export; IBSC, ICMR and biodiversity routes are separate; AI guidelines, DPDP and CWC confer no power", p: 2 },
      { t: "SCOMET controls the physical material, and the software is controlled too because it is AI-enabled", p: 1 },
      { t: "The IBSC approval and MeitY’s India AI Governance Guidelines together authorise the transfer", p: 0 },
    ],
    action: [
      { t: "Place the shipment on administrative hold as a precautionary pause; keep the file and request full end-user/end-use details", p: 2 },
      { t: "Suspend all of the institute’s international research collaborations until a full review is complete", p: 1 },
      { t: "Clear it as a routine academic transfer so the 72-hour deadline is met, and review the paperwork afterwards", p: 0 },
    ],
    coord: [
      { t: "DGFT circulates the case to the relevant IMWG agencies for comments/NOCs, seeking biosafety or AI input only where facts warrant", p: 2 },
      { t: "DGFT asks the institute’s IBSC for its view, then decides on the licence", p: 1 },
      { t: "Circulate the file to every ministry with any connection to biology, AI or national security for clearance", p: 0 },
    ],
    ai: [
      { t: "Classify the software, model weights, technical data, updates and remote access separately against the control list and record the basis", p: 2 },
      { t: "Note that the software’s control status is uncertain and flag it for later review", p: 1 },
      { t: "Treat the software as uncontrolled because the applicant describes it as research software", p: 0 },
      { t: "Treat the software as controlled because it is an AI tool with biological applications", p: 0 },
    ],
    docs: [
      { t: "Issue a written decision (authorise with conditions, defer or refuse) with rationale, outstanding information and a compliance trail", p: 2 },
      { t: "Email the institute that the shipment is delayed pending further checks", p: 1 },
      { t: "Assure the partner university informally that the shipment will arrive on schedule", p: 0 },
    ],
  },

  Kenya: {
    lead: [
      { t: "The county health team validates its source records, with KNPHI and the Ministry of Health supporting the national route", p: 2 },
      { t: "The Ministry of Health, as the overall national health authority", p: 1 },
      { t: "The National Biosafety Authority, because the alert describes a possible biological threat", p: 0 },
      { t: "Kenya CDC, using the surveillance powers in the Kenya CDC Order 2026", p: 0 },
    ],
    bounds: [
      { t: "Surveillance, IHR and Data Protection Act pathways apply; the Biosafety Act (GMOs), trade controls and cyber strategy are not triggered", p: 2 },
      { t: "The Data Protection Act applies to the vendor, and the alert itself should go to the National Biosafety Authority", p: 1 },
      { t: "The Kenya AI Strategy and the Biosafety Act give the national government powers to declare the event", p: 0 },
    ],
    action: [
      { t: "Treat it as an unverified signal; preserve the original data and model output; reconcile the line list; restrict patient-data circulation", p: 2 },
      { t: "Order laboratory testing of all recent respiratory patients at both facilities as a precaution", p: 1 },
      { t: "Announce an outbreak now, as the county official requests, and correct it later if needed", p: 0 },
    ],
    coord: [
      { t: "Refer the validated signal via the national surveillance route; escalate through the National IHR Focal Point only if verified facts meet the threshold", p: 2 },
      { t: "Report the alert to KNPHI and wait for instructions", p: 1 },
      { t: "Notify WHO under the IHR immediately, before the county data are validated", p: 0 },
    ],
    ai: [
      { t: "Use the dashboard as a triage aid: human validation, a retained audit trail, and vendor review of the update and data flows", p: 2 },
      { t: "Note that the dashboard may be wrong and keep using it as before", p: 1 },
      { t: "Rely on the dashboard alert as confirmation that cases have increased", p: 0 },
    ],
    docs: [
      { t: "Record the rationale and assign actions; issue an internal update that a signal is under verification and no outbreak is confirmed", p: 2 },
      { t: "Keep notes in the county team’s files without a formal decision", p: 1 },
      { t: "Publicly describe the alert as a possible emerging biological threat", p: 0 },
    ],
  },

  Mexico: {
    lead: [
      { t: "The state health service, coordinating with the federal health authority under the General Health Law through SINAVE", p: 2 },
      { t: "The federal health authority, acting alone", p: 1 },
      { t: "CIBIOGEM, because the tool uses “biotechnology-grade” analytics", p: 0 },
      { t: "The state communications office, because it has been asked to issue a public alert", p: 0 },
    ],
    bounds: [
      { t: "General Health Law, NOM-017 and data-protection rules apply; LBOGM/CIBIOGEM, export controls and cybercrime law are not triggered", p: 2 },
      { t: "CIBIOGEM has no role, but export-control rules apply to the analytics software", p: 1 },
      { t: "CIBIOGEM should be convened under the LBOGM to assess the signal", p: 0 },
    ],
    action: [
      { t: "Treat the output as an alert for review; preserve the alert and audit trail; de-duplicate and re-check case definitions", p: 2 },
      { t: "Issue a precautionary public alert while the records are being checked", p: 1 },
      { t: "Disregard the alert entirely because it is probably a duplicate-counting artefact", p: 0 },
    ],
    coord: [
      { t: "Validate through SINAVE with federal coordination; follow investigation and notification procedures only if the corrected data still show a rise", p: 2 },
      { t: "The state checks the records and informs federal authorities afterwards if needed", p: 1 },
      { t: "Set up a new ad hoc reporting channel with the vendor and CIBIOGEM", p: 0 },
    ],
    ai: [
      { t: "Request the tool owner’s technical note (data, duplicate logic, model version, limits); keep the supplier out of the public-health decision", p: 2 },
      { t: "Ask the supplier whether the tool might have miscounted", p: 1 },
      { t: "Let the supplier confirm whether the rise is real", p: 0 },
    ],
    docs: [
      { t: "Document the false-positive mechanism or confirmed rise, with actions; communicate that a signal is under verification", p: 2 },
      { t: "Record the duplicate finding internally only", p: 1 },
      { t: "Publish a public alert about a respiratory cluster now", p: 0 },
    ],
  },

  "Vietnam": {
    lead: [
      { t: "The laboratory manager and biosafety officer under Law 114/2025 and Decree 165/2026, within the Ministry of Health/provincial health chain", p: 2 },
      { t: "The provincial health department", p: 1 },
      { t: "The Ministry of Science and Technology, under the Law on AI 134/2025/QH15", p: 0 },
      { t: "The AI system vendor, because its update caused the mismatch", p: 0 },
    ],
    bounds: [
      { t: "Law 114 and Decree 165 govern lab biosafety; the AI Law covers the software’s accountability; Decree 259 and GMO rules are not triggered", p: 2 },
      { t: "Decree 103/2016 is still the general lab-biosafety rule; the AI Law and Decree 259 do not take over the incident", p: 1 },
      { t: "Decree 259/2025 on strategic trade control governs the incident", p: 0 },
    ],
    action: [
      { t: "Pause processing of that specimen within existing containment; verify its identity and classification; preserve the system logs", p: 2 },
      { t: "Halt all specimen processing in the laboratory until the system is fixed", p: 1 },
      { t: "Process the specimen using the AI system’s classification, since it is the newer record", p: 0 },
    ],
    coord: [
      { t: "Resolve within the facility chain; notify the competent health authority if broader non-compliance or reportable-disease criteria are met", p: 2 },
      { t: "Report the mismatch to the provincial health authority and wait", p: 1 },
      { t: "Escalate immediately to national authorities and WHO as a biosafety incident", p: 0 },
    ],
    ai: [
      { t: "Obtain the vendor’s change log, label mapping and validation status; prevent silent reclassification; require controlled change management", p: 2 },
      { t: "Ask the vendor to fix the label in the next update", p: 1 },
      { t: "Accept the AI system’s classification as authoritative from now on", p: 0 },
    ],
    docs: [
      { t: "Record the discrepancy, system version and resolver; correct affected records, inform users, and name who approves return to normal use", p: 2 },
      { t: "Note the mismatch in the laboratory logbook", p: 1 },
      { t: "Correct the paper form to match the system and move on", p: 0 },
    ],
  },
};

// Case 1 in the shared case shape used by app.js (Cases 2 and 3 carry their own rubric).
const CASE1 = {
  name: "Four National Scenarios",
  criteria: CONCEPTS.map(c => ({ ...c, rubric: RUBRIC[c.id] })),
  bands: BANDS,
  countries: Object.fromEntries(Object.entries(CASES).map(([k, v]) => [k, { ...v, options: OPTIONS[k] }])),
};
