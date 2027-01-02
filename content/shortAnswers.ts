/**
 * Short-answer registry — definition-first 40–60-word answers rendered in the
 * <AnswerBox> under a page H1 for AEO/GEO (AI Overviews, Perplexity, ChatGPT,
 * featured snippets, voice).
 *
 * Keyed by `"<kind>:<slug>"` — kind ∈ service | audit | industry | city |
 * course | combo | blog. Templates look up their key and render the box only
 * when an entry exists, so coverage rolls out progressively without ever
 * shipping an empty box.
 *
 * Authoring rules (keep future entries consistent):
 *   • Lead with the definition ("X is …"), plain language, no marketing adjectives.
 *   • 40–60 words. One paragraph. Answerable/quotable standalone.
 *   • End with what Macksofy specifically does + India/UAE where it's true.
 *   • Never claim a capability or credential Macksofy doesn't have.
 */

export interface ShortAnswer {
  /** Question-phrased H2 rendered above the answer. */
  q: string;
  /** 40–60 word definition-first answer. */
  a: string;
  /**
   * Optional 130-170-word passage rendered under `a`: scope, standards and
   * deliverables, using only facts already stated on the page. Not inherited
   * by combo (city x service) answers, so 69 pages never repeat one block.
   */
  detail?: string;
}

export const SHORT_ANSWERS: Record<string, ShortAnswer> = {
  "blog:rag-tenant-isolation-security-testing": {
    q: "How do you test tenant isolation in a RAG application?",
    a: "Test tenant isolation by placing distinct marker documents in two test accounts, querying as each identity, and inspecting retrieved document IDs as well as answers. Repeat after access revocation and cache refresh. The pass condition is that unauthorized content never enters retrieval context, even when the final answer hides its citation.",
  },
  "blog:prompt-injection-test-evidence-for-ai-apps": {
    q: "What proves a prompt injection is a security finding?",
    a: "A prompt injection is a security finding when lower-trust content causes an unauthorized data disclosure or action across a defined boundary. Preserve the injected content, user task, application trace, tool arguments, and observed result. A changed tone or repeated phrase alone does not establish an exploitable application failure.",
  },
  "blog:multimodal-ai-image-audio-security-testing": {
    q: "What does multimodal AI security testing examine?",
    a: "Multimodal AI security testing follows images, audio, and scanned files from upload through extraction, model context, and downstream actions. It checks whether instructions hidden in media can change the assistant's behavior or tool use, while separating perception errors from authorization failures and preserving each intermediate output.",
  },
  "blog:llm-api-abuse-cost-and-quota-testing": {
    q: "How do you test an LLM API for cost abuse?",
    a: "Measure requests, tokens, concurrent streams, retries, and tool-triggered calls against the account's actual quota. Then check whether cancellation, model switching, or rejected requests bypass billing controls. Use a bounded test budget and compare application counters with provider usage; request limits alone may miss expensive individual calls.",
  },
  "blog:ai-model-supply-chain-security-review": {
    q: "What belongs in an AI model supply chain review?",
    a: "A model supply chain review traces artifacts, hashes, loaders, custom code, dependencies, training data, and deployment approvals to their sources. It checks what executes when a model loads and who can change the release. The output is a reproducible provenance and permission record, plus a tested rollback path.",
  },
  "blog:ai-assistant-data-privacy-boundaries": {
    q: "Where can an AI assistant leak private data?",
    a: "Private data can persist in prompts, retrieval context, traces, support logs, exports, and long-term memory after a chat ends. Test access and deletion at every copy with synthetic markers. A safe final answer or a successful UI deletion does not prove that downstream storage and operational logs are protected.",
  },
  "blog:ai-security-regression-testing-release-gates": {
    q: "What is an AI security regression test?",
    a: "An AI security regression test checks that a previously demonstrated unauthorized outcome remains blocked after changes to a model, prompt, index, connector, or tool. Assert the access or action result rather than exact response wording. Version the test inputs and evidence, repeat variable cases, and assign a release owner.",
  },
  "blog:llm-output-validation-downstream-actions": {
    q: "Why must applications validate LLM output?",
    a: "LLM output is untrusted when an application turns it into an email, database write, API call, or rendered markup. Test the boundary with harmless canary actions and capture the generated value, validator decision, authorization check, and final action. Server-side validation must remain effective even when the model appears compliant.",
  },
  "blog:ai-infrastructure-exposure-review": {
    q: "What does an AI infrastructure assessment cover?",
    a: "An AI infrastructure assessment maps the public edge, model service, vector store, artifact storage, job runner, and management plane. It verifies network reachability and workload permissions from realistic identities, then shows whether an exposed path allows unauthorized inference, data access, artifact download, or administrative change.",
  },
  "blog:llm-answer-grounding-hallucination-evaluation": {
    q: "How do you evaluate LLM answer grounding?",
    a: "Evaluate grounding with questions whose answers and supporting passages are known in advance, including questions with no answer. Score correctness, source support, citation accuracy, and abstention separately. A plausible answer with an unrelated citation is a provenance failure, even when its conclusion happens to be correct.",
  },
  "blog:ai-fairness-bias-testing-practical-scope": {
    q: "How should an AI fairness test be scoped?",
    a: "Scope an AI fairness test around the decision the system influences, affected groups, error types, and the cost of each error. Use governed evaluation data and compare outcomes across relevant cohorts with uncertainty stated. Small samples or one aggregate score cannot justify a claim that a model is unbiased.",
  },
  "blog:ai-chatbot-reliability-latency-fallback-testing": {
    q: "What should AI chatbot reliability testing measure?",
    a: "Measure time to a useful response, task completion, failure messaging, and safe fallback when model, retrieval, or tool dependencies fail. Separate each component's latency and test retries for duplicate actions. Degraded behavior must preserve authorization and logging, not merely keep the chat window responsive.",
  },
  "blog:malware-triage-evidence-preservation-playbook": {
    q: "What should you preserve before malware analysis?",
    a: "Preserve the original sample, its hash and source, collection time, affected host, execution timeline, and relevant process and network telemetry. Analyze a controlled copy and coordinate containment before changing the host. The goal is to establish what ran and what it touched, not only name a malware family.",
  },
  "blog:internal-network-pentest-segmentation-test-plan": {
    q: "How does an internal network test validate segmentation?",
    a: "Start from representative low-privilege network positions and test defined paths that should be blocked. Record source, destination, protocol, identity, and whether a meaningful action succeeded. Reachability alone is weaker evidence than unauthorized access. Retest the same paths after firewall or identity changes.",
  },
  "blog:enterprise-wifi-security-assessment-scope": {
    q: "What should an enterprise wireless assessment include?",
    a: "An enterprise wireless assessment separates corporate, guest, and device networks, then tests enrollment, client isolation, deprovisioning, and access to internal systems from each class. It also checks detection of lookalike access points. Coordinate radio tests and report observed access against the documented policy.",
  },
  "blog:security-staff-augmentation-role-design": {
    q: "How do you scope security staff augmentation?",
    a: "Translate the security backlog into deliverables, access level, hours, supervision, and exit criteria before choosing a job title. Evaluate candidates with sanitized work samples relevant to the role. Assign an internal owner for decisions and plan knowledge transfer and access removal when the assignment ends.",
  },
  // ─────────────────────────── PAGES ───────────────────────────
  "page:about": {
    q: "Who is Macksofy Technologies?",
    a: "Macksofy Technologies is a cybersecurity consulting and training company founded in 2014 and headquartered in Bandra Kurla Complex, Mumbai. It tests, monitors and audits the systems of organisations across India and the UAE, and trains security teams as an EC-Council Accredited Training Center.",
    detail: "Macksofy works across four disciplines and serves seven industry groups: banking and financial services; healthcare and life sciences; SaaS and fintech; manufacturing and operational technology; government and the public sector; energy, power and utilities; and insurance. Offensive security covers VAPT, penetration testing, red teaming, and API and AI security assessments. Defensive engineering covers managed SOC design and operation, and digital forensics and incident response. Audit and compliance maps engagements to the frameworks regulated organisations report against, including the RBI Cyber Security Framework, SEBI's CSCRF and ISO 27001; the firm has been empanelled by CERT-In for providing information security auditing services since 2023, and was re-empanelled in 2026. Training runs EC-Council certification courses such as CEH, and customized corporate programmes for security and engineering teams. Its work is aimed at regulated and high-growth organisations, and it is delivered from Mumbai to clients across India and the UAE.",
  },
  // ─────────────────────────── SERVICES (24) ───────────────────────────
  "service:penetration-testing": {
    q: "What is penetration testing?",
    a: "Penetration testing is an authorized, simulated cyberattack in which security engineers safely exploit vulnerabilities in your applications, network, or cloud to prove real business impact before criminals do. Macksofy delivers CERT-In-format penetration tests across India and the UAE, each with proof-of-concept exploits and a remediation retest included.",
  },
  "service:vapt": {
    q: "What is VAPT?",
    a: "VAPT (Vulnerability Assessment and Penetration Testing) combines automated scanning with manual, expert-led exploitation. The assessment finds weaknesses at breadth; the penetration test proves which are actually exploitable and how far an attacker could reach. Macksofy delivers CERT-In-empanelled VAPT for BFSI, fintech, and SaaS across India and the UAE.",
    detail: "A VAPT engagement starts with scoping: which applications, APIs, hosts and environments are in play, and which user roles must be tested. Automated scanning then maps known weaknesses across that scope, and manual testing tries to exploit them, chain them and measure how far an attacker could reach. That matters because IBM's 2025 Cost of a Data Breach study put the average breach in India at a record ₹22 crore (INR 220 million), 13% more than in 2024. Macksofy aligns the testing with the OWASP Top 10 and NIST SP 800-115, scores findings with CVSS plus a business-risk rating, gives remediation guidance per CWE, and updates the client's risk register with the results. The deliverable is a VAPT report in CERT-In submission format, with findings tracked by severity, asset, owner and due date, a free retest within 30 days, and an annual closure letter. Engagements usually run 5 to 15 days, depending on scope, for BFSI, fintech and SaaS organisations in India and the UAE.",
  },
  "service:managed-soc": {
    q: "What is a managed SOC?",
    a: "A managed SOC (Security Operations Center) is an outsourced team that monitors your logs, detects threats, and responds to incidents around the clock using a SIEM. Macksofy builds and runs SOCs on Wazuh, Microsoft Sentinel, and Splunk, with detection content mapped to RBI, SEBI, and MITRE ATT&CK.",
    detail: "Macksofy designs, builds and operates security operations centres, from a first SIEM rollout to a fully tuned 24x7 detection capability. The work covers the whole build: an architecture design, a SIEM deployed with high availability and disaster recovery, and detection content mapped to MITRE ATT&CK. The SIEM can be Wazuh with ELK, which suits Indian data-residency needs, or an existing Splunk or Microsoft Sentinel deployment. At handover the client receives an ATT&CK coverage matrix, more than 100 tuned detection rules, a library of at least 20 incident-response playbooks, and onboarding and training for its analysts. Organisations that do not want to staff the SOC themselves can add 24x7 monitoring as a managed detection and response service. For regulated BFSI entities, detection content is also mapped to RBI and SEBI requirements. CERT-In's 2022 directions require organisations in India to report specified incidents within 6 hours and keep ICT logs for a rolling 180 days, so log retention and incident reporting have to be planned around those limits.",
  },
  "service:web-application-security": {
    q: "What is web application penetration testing?",
    a: "Web application penetration testing manually probes your website or web app for exploitable flaws — injection, broken authentication, access-control gaps, and business-logic abuse — using the OWASP methodology. Macksofy delivers CERT-In-format web app pentests with working proof-of-concept exploits and developer-ready remediation across India and the UAE.",
  },
  "service:api-security": {
    q: "What is API security testing?",
    a: "API security testing manually assesses your REST, GraphQL, and mobile-backend APIs against the OWASP API Security Top 10 — BOLA/IDOR, broken authentication, mass assignment, and rate-limit abuse. Macksofy validates each finding with a working exploit and maps fixes to your framework, for fintech and SaaS across India and the UAE.",
  },
  "service:mobile-application-security": {
    q: "What is mobile application security testing?",
    a: "Mobile app penetration testing assesses your Android and iOS apps against the OWASP MASVS — insecure storage, certificate-pinning bypass, weak crypto, and API abuse — combining static and dynamic analysis on real devices. Macksofy delivers CERT-In-format mobile pentests for banking and fintech apps across India and the UAE.",
  },
  "service:cloud-security": {
    q: "What is a cloud security assessment?",
    a: "A cloud security assessment reviews your AWS, Azure, or GCP environment for misconfigurations, over-permissive IAM, exposed storage, and weak network controls, benchmarked against CIS and provider best practice. Macksofy combines CSPM tooling with manual review and maps findings to RBI, SEBI, and DPDP data-residency requirements.",
  },
  "service:red-teaming": {
    q: "What is red teaming?",
    a: "Red teaming is a goal-based, full-scope adversary simulation that tests people, process, and technology together — using phishing, physical, and assumed-breach entry to reach a defined objective such as domain admin or a payment system. Macksofy runs MITRE ATT&CK-aligned red teams for Indian BFSI and UAE banks.",
  },
  "service:digital-forensics-incident-response": {
    q: "What is DFIR?",
    a: "DFIR (Digital Forensics and Incident Response) is the discipline of containing a live cyberattack, investigating how it happened, and recovering safely — covering ransomware, business email compromise, and Active Directory compromise. Macksofy's GCFA/GREM/CHFI-certified team responds across India, preserves evidence, and files CERT-In incident reports.",
  },
  "service:malware-analysis": {
    q: "What is malware analysis?",
    a: "Malware analysis reverse-engineers a suspicious file to determine what it does, how it spreads, and how to detect and remove it — using static, dynamic, and sandbox techniques. Macksofy extracts indicators of compromise and YARA rules to harden your defences after an incident, for enterprises across India.",
  },
  "service:threat-intelligence": {
    q: "What is cyber threat intelligence?",
    a: "Cyber threat intelligence is curated, actionable knowledge about the attackers, tools, and techniques targeting your sector — turned into detections, blocklists, and risk decisions. Macksofy delivers finished intelligence mapped to MITRE ATT&CK and your attack surface, so your SOC hunts the threats that actually matter to Indian and UAE businesses.",
  },
  "service:iot-ot-security": {
    q: "What is IoT and OT security?",
    a: "IoT/OT security protects the connected devices and industrial control systems (ICS/SCADA) that run manufacturing, energy, and utilities — where a safety-first approach matters more than IT patching. Macksofy assesses OT networks against IEC 62443 and NCIIPC guidance, segmenting the Purdue model without tripping production.",
  },
  "service:source-code-review": {
    q: "What is secure code review?",
    a: "Secure code review manually inspects your application's source code to find vulnerabilities black-box testing misses — hardcoded secrets, injection sinks, broken authorization, and unsafe crypto. Macksofy combines expert manual review with SAST, mapping findings to OWASP ASVS and CWE risk, for BFSI and SaaS across India.",
  },
  "service:managed-security-services": {
    q: "What are managed security services (MSSP)?",
    a: "Managed security services outsource the day-to-day operation of your security controls — monitoring, detection, response, patching, and reporting — to a specialist provider. Macksofy runs MSSP engagements on your SIEM and endpoint stack, with SLAs and regulator-ready reporting for BFSI, fintech, and SaaS across India and the UAE.",
  },
  "service:annual-security-program": {
    q: "What is an annual security program?",
    a: "An annual security program bundles recurring VAPT, audits, and advisory into one governed calendar so security and compliance stay continuous rather than a yearly scramble. Macksofy structures programs around your regulator's cadence — RBI, SEBI, CERT-In, ISO 27001 — with quarterly testing and a named point of contact.",
  },
  "service:vciso": {
    q: "What is a vCISO?",
    a: "A vCISO (virtual CISO) is an on-demand senior security leader who sets strategy, owns your risk and compliance posture, and reports to the board — without a full-time hire. Macksofy provides CISSP/CISM-certified vCISOs who satisfy the RBI and SEBI requirement for a named, independent security head.",
  },
  "service:purple-teaming": {
    q: "What is purple teaming?",
    a: "Purple teaming runs offensive (red) and defensive (blue) teams together so every simulated attack immediately becomes a validated detection and response improvement. Macksofy executes MITRE ATT&CK techniques against your SOC, measures what your SIEM catches, and closes the gaps — turning red-team findings into lasting detection coverage.",
  },
  "service:network-pentesting": {
    q: "What is network penetration testing?",
    a: "Network penetration testing attacks your internal and external network infrastructure — servers, firewalls, VPNs, and Active Directory — to find and exploit the weaknesses an intruder would use to move laterally. Macksofy delivers CERT-In-format network pentests with segmentation validation for enterprises across India and the UAE.",
  },
  "service:wireless-pentesting": {
    q: "What is wireless penetration testing?",
    a: "Wireless penetration testing assesses your Wi-Fi networks for weak encryption, rogue access points, and guest-to-corporate bridging that let an attacker onto your internal network from the car park. Macksofy tests WPA2/WPA3, segmentation, and NAC controls, delivering a CERT-In-format report for offices across India.",
  },
  "service:ai-pentesting": {
    q: "What is AI application security testing?",
    a: "AI application security testing examines the model, the surrounding app, retrieval data, APIs and tools as one system. It tests prompt injection, cross-user data access, unsafe tool actions, model API abuse and output handling across chatbots, RAG systems, agents and other AI features.",
  },
  "service:staffing-service": {
    q: "What is cybersecurity staffing?",
    a: "Cybersecurity staffing places vetted, certified security professionals — SOC analysts, pentesters, and compliance specialists — into your team on contract or permanent terms. Macksofy draws on its training academy to supply OSCP/CEH/CySA+-certified talent to BFSI, MSSPs, and product security teams across India and the UAE.",
  },
  "service:identity-security-zero-trust": {
    q: "What is Zero Trust identity security?",
    a: "Zero Trust identity security replaces implicit network trust with continuous verification — strong authentication, least-privilege access, and segmentation so a stolen credential can't roam freely. Macksofy assesses and builds IAM, PAM, and Zero Trust architectures aligned to the RBI IT-Governance mandate for banks and enterprises across India.",
  },
  "service:network-security-architecture": {
    q: "What is network security architecture?",
    a: "Network security architecture designs how your networks are segmented, monitored, and defended — spanning firewalls, SASE/ZTNA, and OT zoning — so a breach in one area can't spread. Macksofy designs and reviews architectures to IEC 62443 and Zero Trust principles for enterprises and industrial operators across India.",
  },
  "service:phishing-simulation": {
    q: "What is a phishing simulation?",
    a: "A phishing simulation sends controlled, realistic phishing emails to your staff to measure who clicks, reports, or submits credentials — then trains them. Macksofy runs GoPhish-based campaigns with India-context lures and board-ready metrics, turning your people from the weakest link into an active detection layer.",
  },

  // ─────────────────────────── AUDITS (33) ───────────────────────────
  "audit:cybersecurity-audit": {
    q: "What is a cybersecurity audit?",
    a: "A cybersecurity audit systematically evaluates your security controls, policies, and technical posture against a defined standard, producing evidence of what's compliant and a prioritized remediation plan. Macksofy is a CERT-In empanelled auditor; our reports are accepted by RBI, SEBI, IRDAI, and other Indian regulators without rework.",
  },
  "audit:compliance-audit": {
    q: "What is a compliance audit?",
    a: "A compliance audit checks whether your organization meets the specific security and privacy obligations of a law or framework — CERT-In, RBI, SEBI, ISO 27001, or DPDP — and documents the gaps. Macksofy's CERT-In empanelled auditors deliver regulator-ready evidence packs for enterprises across India and the UAE.",
  },
  "audit:risk-assessment": {
    q: "What is a cybersecurity risk assessment?",
    a: "A risk assessment identifies your assets, the threats against them, and the likelihood and impact of each, so you can prioritize security spend where it matters most. Macksofy runs ISO 27005-based assessments that feed directly into RBI, SEBI, and ISO 27001 compliance for Indian enterprises.",
  },
  "audit:cert-in-empanelled-audit": {
    q: "What is a CERT-In empanelled audit?",
    a: "A CERT-In empanelled audit is a security assessment performed by an auditor formally empanelled by CERT-In (MeitY, Government of India), delivered in the report format that regulators such as RBI, SEBI, UIDAI and IRDAI expect. Macksofy is CERT-In empanelled and delivers these audits — VAPT, application, and infrastructure — across India.",
    detail: "A CERT-In empanelled audit follows CERT-In's information security audit scope and maps findings to the framework the auditee reports against, such as the RBI Cyber Security Framework, SEBI's CSCRF, the UIDAI Aadhaar authentication model or the Cyber Crisis Management Plan. It typically combines VAPT with a review of configurations and security processes across the applications, networks and cloud systems in scope. It applies to banks, NBFCs, brokers, payment aggregators, government and PSU systems, Aadhaar ecosystem entities and critical information infrastructure. Macksofy is empanelled by CERT-In for providing information security auditing services and supplies an empanelment letter for each engagement. Each engagement delivers an audit report in the regulator-prescribed format, a findings register with risk rating, due date and management response, a free retest of remediated findings, a closure letter, and advisory support when the regulator inspects.",
  },
  "audit:rbi-csf": {
    q: "What is RBI Cyber Security Framework compliance?",
    a: "The RBI Cyber Security Framework mandates baseline and graded security controls for banks, NBFCs, and cooperative banks — covering governance, VAPT, SOC, and incident reporting. Macksofy audits and remediates against the framework, delivering the System Audit Report and evidence RBI inspectors expect, for BFSI across India.",
  },
  "audit:sebi-cscrf": {
    q: "What is SEBI CSCRF compliance?",
    a: "SEBI's Cyber Security and Cyber Resilience Framework (CSCRF) sets graded obligations for regulated entities and market infrastructure — VAPT, SOC, SBOM, and a Cyber Capability Index. Macksofy delivers CSCRF gap assessments, audits, and the ISO 27001 plus VAPT control stack SEBI requires.",
  },
  "audit:sebi-sar": {
    q: "What is a SEBI System Audit Report?",
    a: "A SEBI System Audit Report (SAR) is the periodic, auditor-signed assessment of a market intermediary's IT systems and cyber controls that SEBI mandates. Macksofy, as a CERT-In empanelled auditor, conducts the system audit and produces the SAR in SEBI's prescribed format.",
  },
  "audit:irdai-compliance": {
    q: "What is IRDAI cybersecurity compliance?",
    a: "IRDAI's information and cyber security guidelines require insurers to run VAPT, appoint a CISO, and report incidents. Macksofy audits insurers and insurtechs against the IRDAI framework, covering ISNP systems and policyholder data protection under DPDP, across India.",
  },
  "audit:dpdp-act": {
    q: "What is DPDP Act compliance?",
    a: "The Digital Personal Data Protection Act, 2023 governs how Indian businesses collect, process and protect personal data — mandating consent, breach notification and data-principal rights. The DPDP Rules, 2025, published 14 November 2025, put it on a clock: Data Fiduciary obligations apply in substance around May 2027. Macksofy runs DPDP gap assessments, builds consent and RoPA frameworks, and prepares Significant Data Fiduciaries for audit.",
  },
  "audit:regulatory-vapt": {
    q: "What is regulatory VAPT?",
    a: "Regulatory VAPT is vulnerability assessment and penetration testing performed specifically to satisfy a regulator's mandate — RBI, SEBI, IRDAI, or PCI-DSS — in the format and cadence they require. Macksofy, a CERT-In empanelled auditor, delivers VAPT reports built to those regulators' formats.",
  },
  "audit:iso-27001": {
    q: "What is ISO 27001 certification?",
    a: "ISO/IEC 27001 is the international standard for an Information Security Management System (ISMS) — a governed set of policies, controls, and continuous improvement. Macksofy runs the full journey: gap assessment, risk treatment, control implementation, and internal audit to get you certification-ready, across India and the UAE.",
  },
  "audit:iso-27017": {
    q: "What is ISO 27017?",
    a: "ISO/IEC 27017 extends ISO 27001 with a code of practice for cloud security controls, clarifying responsibilities between cloud providers and their customers. Macksofy helps cloud-native and SaaS businesses implement and evidence 27017 controls alongside their existing ISMS.",
  },
  "audit:iso-27018": {
    q: "What is ISO 27018?",
    a: "ISO/IEC 27018 is the code of practice for protecting personally identifiable information (PII) in public clouds. Macksofy helps SaaS and data-processing businesses implement 27018 to demonstrate privacy assurance to customers and align with DPDP and GDPR obligations.",
  },
  "audit:iso-27701": {
    q: "What is ISO 27701?",
    a: "ISO/IEC 27701 extends ISO 27001 into a Privacy Information Management System (PIMS), operationalizing data-protection controls. Macksofy implements 27701 to help Indian businesses evidence DPDP and GDPR compliance on top of an existing ISMS.",
  },
  "audit:iso-42001": {
    q: "What is ISO 42001?",
    a: "ISO/IEC 42001 is the first management-system standard for artificial intelligence, governing how organizations develop and deploy AI responsibly. Macksofy helps AI-driven businesses implement 42001 controls for risk, transparency, and accountability across their model lifecycle.",
  },
  "audit:soc-2": {
    q: "What is SOC 2 compliance?",
    a: "SOC 2 is an independent attestation that a service organization's controls meet the Trust Services Criteria — security, availability, confidentiality, processing integrity, and privacy. Macksofy runs SOC 2 readiness, control implementation, and evidence collection so Indian SaaS companies can sell to US and global enterprises.",
  },
  "audit:nist-csf": {
    q: "What is the NIST Cybersecurity Framework?",
    a: "The NIST Cybersecurity Framework organizes security around six functions — Govern, Identify, Protect, Detect, Respond, Recover — as a flexible, risk-based benchmark. Macksofy assesses your maturity against CSF 2.0 and builds a prioritized roadmap, mapping it to your Indian regulatory requirements.",
  },
  "audit:pci-dss": {
    q: "What is PCI-DSS compliance?",
    a: "PCI-DSS is the mandatory security standard for any business that stores, processes, or transmits payment-card data, spanning network, encryption, and access controls. Macksofy runs PCI-DSS 4.0 gap assessments, segmentation validation, and the required penetration test for fintech and merchants across India and the UAE.",
  },
  "audit:hipaa": {
    q: "What is HIPAA compliance?",
    a: "HIPAA sets US requirements for protecting patient health information (PHI) — relevant to Indian healthcare BPOs and health-tech serving US clients. Macksofy assesses administrative, physical, and technical safeguards and remediates gaps so healthcare processors can evidence HIPAA compliance.",
  },
  "audit:gdpr": {
    q: "What is GDPR compliance?",
    a: "The EU General Data Protection Regulation governs how organizations handle EU residents' personal data, with strict consent, transfer, and breach rules and heavy fines. Macksofy helps Indian businesses serving EU customers map processing, implement controls, and align GDPR with DPDP obligations.",
  },
  "audit:rbi-digital-lending": {
    q: "What is RBI Digital Lending compliance?",
    a: "RBI's Digital Lending Guidelines govern how lending apps and their partners handle data, disclosures, and customer protection. Macksofy audits lending platforms and lending service providers against the guidelines, covering data localization, app security, and DPDP alignment for fintech across India.",
  },
  "audit:rbi-it-governance": {
    q: "What is the RBI IT Governance Master Direction?",
    a: "The RBI Master Direction on IT Governance, Risk, and Assurance mandates board-level IT oversight, a named CISO, and independent assurance for regulated entities. Macksofy runs readiness assessments and audits against the direction for banks and NBFCs across India.",
  },
  "audit:rbi-it-outsourcing": {
    q: "What is RBI IT outsourcing compliance?",
    a: "RBI's IT outsourcing directions require banks and NBFCs to govern and audit their IT and cloud service providers, retaining accountability for outsourced functions. Macksofy assesses your vendor-risk program and third-party controls against the RBI framework for BFSI across India.",
  },
  "audit:sebi-mii": {
    q: "What is SEBI MII compliance?",
    a: "SEBI Market Infrastructure Institutions — stock exchanges, depositories, and clearing corporations — face the highest tier of cyber obligations: a dedicated SOC, frequent VAPT, and system audits. Macksofy delivers CSCRF-aligned audits, VAPT, and SOC support for MIIs and qualified regulated entities.",
  },
  "audit:dpdp-sdf": {
    q: "What is a DPDP Significant Data Fiduciary?",
    a: "Under the DPDP Act, the government can designate high-volume or high-risk processors as Significant Data Fiduciaries, triggering extra duties — an India-based Data Protection Officer, Data Protection Impact Assessments and independent data audits, which the DPDP Rules, 2025 make annual ahead of the roughly May 2027 compliance date. Macksofy prepares SDFs for these obligations and conducts the required DPDP audit.",
  },
  "audit:uae-pdpl": {
    q: "What is UAE PDPL compliance?",
    a: "The UAE Personal Data Protection Law (Federal Decree-Law 45/2021) governs personal-data processing across the Emirates, with consent, transfer, and breach requirements. Macksofy runs PDPL gap assessments and control implementation for businesses operating in the UAE and wider GCC.",
  },
  "audit:nesa-uae-ias": {
    q: "What is NESA / UAE IAS compliance?",
    a: "The UAE Information Assurance Standards, issued by NESA/SIA, mandate security controls for entities in critical sectors across management and technical domains. Macksofy assesses and implements the UAE IAS controls for banks, government, and critical infrastructure in the UAE.",
  },
  "audit:adhics": {
    q: "What is ADHICS compliance?",
    a: "ADHICS (Abu Dhabi Healthcare Information and Cyber Security Standard) sets mandatory security controls for healthcare entities in the Emirate of Abu Dhabi. Macksofy audits hospitals, clinics, and health-tech against ADHICS, protecting patient data and clinical systems.",
  },
  "audit:desc-isr": {
    q: "What is DESC ISR compliance?",
    a: "The Dubai Electronic Security Center's Information Security Regulation (ISR) mandates security controls for Dubai government entities and their service partners. Macksofy assesses and implements DESC ISR controls for organizations operating with the Dubai government.",
  },
  "audit:sama-csf": {
    q: "What is SAMA CSF compliance?",
    a: "The Saudi Central Bank (SAMA) Cyber Security Framework mandates graded controls and maturity for banks, insurers, and financial firms in Saudi Arabia. Macksofy delivers SAMA CSF gap assessments and maturity uplift for financial institutions across the Kingdom.",
  },
  "audit:cbuae-cyber": {
    q: "What is CBUAE cybersecurity compliance?",
    a: "The Central Bank of the UAE mandates cybersecurity and operational-resilience controls for licensed financial institutions. Macksofy assesses banks, exchange houses, and fintechs against the CBUAE requirements, aligning them with NESA and UAE PDPL.",
  },
  "audit:nca-ecc-2": {
    q: "What are NCA Essential Cybersecurity Controls?",
    a: "Saudi Arabia's National Cybersecurity Authority Essential Cybersecurity Controls (ECC) are mandatory for government and critical-sector organizations, spanning governance, defence, resilience, and third-party domains. Macksofy runs ECC gap assessments and implementation for entities operating in Saudi Arabia.",
  },
  "audit:nciipc-cii-audit": {
    q: "What is an NCIIPC / CII audit?",
    a: "India's NCIIPC protects Critical Information Infrastructure — systems whose failure would impact national security or the economy. Under IT Act §70, CII operators must meet defined controls. Macksofy audits CII operators in power, telecom, and finance against NCIIPC guidance.",
  },
  "audit:cicra": {
    q: "What is a CICRA compliance audit?",
    a: "A CICRA audit tests compliance with India's Credit Information Companies (Regulation) Act, 2005 and the RBI Master Direction on credit information reporting — covering submission accuracy to CIBIL, Experian, Equifax and CRIF, the 30-day dispute-resolution mandate, and Section 17A consumer rights. Macksofy audits both credit bureaus and the lenders, NBFCs and fintechs that feed them.",
  },
  "audit:wasa-audit": {
    q: "What is a WASA (Web Application Security Assessment)?",
    a: "A WASA (Web Application Security Assessment) is a structured security test of a web application against the OWASP Top 10 and ASVS, combining automated scanning with manual, expert-led exploitation. In India's ABDM digital-health ecosystem, a WASA report from a CERT-In empanelled auditor such as Macksofy is the evidence integrators file with the National Health Authority for M1/M2/M3 milestone sign-off.",
  },

  // ─────────────────────────── INDUSTRIES (7) ───────────────────────────
  "industry:bfsi": {
    q: "What is BFSI cybersecurity?",
    a: "BFSI cybersecurity protects banks, financial services, and insurers — the most-targeted, most-regulated sector — against fraud, ransomware, and data theft while meeting RBI, SEBI, and IRDAI mandates. Macksofy secures BFSI with CERT-In-format VAPT, managed SOC, and regulator-aligned audits across India and the UAE.",
  },
  "industry:healthcare": {
    q: "What is healthcare cybersecurity?",
    a: "Healthcare cybersecurity protects patient data, connected medical devices, and clinical systems from breaches and ransomware while meeting DPDP, HIPAA, and ADHICS obligations. Macksofy secures hospitals, diagnostics, and health-tech with VAPT, medical-device testing, and compliance audits across India and the UAE.",
  },
  "industry:saas-fintech": {
    q: "What is SaaS and fintech cybersecurity?",
    a: "SaaS and fintech cybersecurity secures multi-tenant platforms, APIs, and payment flows against account takeover, data leakage, and business-logic abuse — while evidencing SOC 2, PCI-DSS, and RBI compliance to enterprise buyers. Macksofy delivers app and API pentests, cloud security, and audits for high-growth SaaS and fintech.",
  },
  "industry:manufacturing-ot": {
    q: "What is manufacturing and OT cybersecurity?",
    a: "Manufacturing and OT cybersecurity protects factories and industrial control systems (ICS/SCADA) where uptime and safety outrank IT patching. Macksofy secures the Purdue-model network against IEC 62443, segments IT from OT, and meets NCIIPC obligations for manufacturers across India.",
  },
  "industry:government-psu": {
    q: "What is government and PSU cybersecurity?",
    a: "Government and PSU cybersecurity protects public-sector systems and citizen data under CERT-In directions and NCIIPC critical-infrastructure rules. Macksofy, a CERT-In empanelled auditor, delivers VAPT, audits, and incident response for government departments and public-sector undertakings across India.",
  },
  "industry:energy-utilities": {
    q: "What is energy and utilities cybersecurity?",
    a: "Energy and utilities cybersecurity defends power, grid, and utility control systems — critical infrastructure where a cyberattack can cause physical outages. Macksofy assesses OT/ICS against IEC 62443 and the CEA power-sector guidelines and meets NCIIPC §70A obligations for operators across India.",
  },
  "industry:insurance": {
    q: "What is insurance cybersecurity?",
    a: "Insurance cybersecurity protects policyholder data, ISNP platforms, and actuarial systems under IRDAI's information-security guidelines and DPDP. Macksofy secures insurers and insurtechs with VAPT, managed SOC, and IRDAI-aligned audits, covering health and financial data across India.",
  },

  // ─────────────────────────── CITIES (12) ───────────────────────────
  "city:mumbai": {
    q: "Why do Mumbai businesses need a cybersecurity partner?",
    a: "Mumbai is India's financial capital — home to the RBI, SEBI, the stock exchanges, and the densest concentration of banks and fintechs — making it the most-targeted and most-regulated city for cyberattacks. Macksofy, headquartered in BKC, delivers CERT-In-empanelled VAPT, managed SOC, and RBI/SEBI audits to Mumbai enterprises.",
  },
  "city:delhi": {
    q: "Why do Delhi NCR businesses need a cybersecurity partner?",
    a: "Delhi NCR concentrates government bodies, large enterprises, and public-sector undertakings whose systems face constant nation-state and criminal targeting under CERT-In and NCIIPC mandates. Macksofy delivers CERT-In-empanelled VAPT, red teaming, managed SOC, and compliance audits to Delhi, Gurugram, and Noida organizations.",
  },
  "city:bengaluru": {
    q: "Why do Bengaluru businesses need a cybersecurity partner?",
    a: "Bengaluru is India's product-and-SaaS capital, where fast-shipping engineering teams and cloud-native platforms create a large, fast-changing attack surface that outpaces security. Macksofy delivers application and API penetration testing, cloud security assessments, and SOC 2 readiness to Bengaluru startups and product companies.",
  },
  "city:hyderabad": {
    q: "Why do Hyderabad businesses need a cybersecurity partner?",
    a: "Hyderabad's economy spans IT services, pharma, and life sciences — sectors handling sensitive research, health, and financial data under DPDP and global compliance regimes. Macksofy runs a regional hub here, delivering VAPT, managed SOC, cloud security, and compliance audits to Hyderabad enterprises.",
  },
  "city:chennai": {
    q: "Why do Chennai businesses need a cybersecurity partner?",
    a: "Chennai combines automotive and industrial manufacturing with BFSI back-office and SaaS operations, spanning both IT and OT attack surfaces. Macksofy delivers penetration testing, OT/ICS security to IEC 62443, managed SOC, and CERT-In-format audits to Chennai manufacturers and service firms.",
  },
  "city:pune": {
    q: "Why do Pune businesses need a cybersecurity partner?",
    a: "Pune blends a large IT-services base with automotive and industrial manufacturing, exposing both enterprise IT and factory OT systems to attack. Macksofy delivers VAPT, OT/ICS security, cloud assessments, and compliance audits to Pune's technology and manufacturing companies.",
  },
  "city:noida": {
    q: "Why do Noida businesses need a cybersecurity partner?",
    a: "Noida and Greater Noida host dense IT/ITeS, BPO, and product-engineering operations that process large volumes of customer and financial data under DPDP and client-security mandates. Macksofy delivers application and API pentests, managed SOC, and compliance audits to Noida businesses.",
  },
  "city:gurugram": {
    q: "Why do Gurugram businesses need a cybersecurity partner?",
    a: "Gurugram is India's corporate and fintech hub, home to unicorns, insurers, and multinational headquarters handling high-value financial and personal data under RBI, IRDAI, and DPDP. Macksofy delivers VAPT, red teaming, managed SOC, and regulatory audits to Gurugram enterprises and startups.",
  },
  "city:ahmedabad": {
    q: "Why do Ahmedabad businesses need a cybersecurity partner?",
    a: "Ahmedabad's economy centers on manufacturing, pharma, textiles, and a strong cooperative-banking sector regulated by RBI's cyber framework. Macksofy delivers CERT-In-format VAPT, OT security, managed SOC, and RBI CSF audits to Ahmedabad and wider Gujarat businesses.",
  },
  "city:uae": {
    q: "Why do UAE businesses need a cybersecurity partner?",
    a: "UAE businesses operate under a layered regime — federal PDPL, the NESA/UAE Information Assurance Standards, and emirate rules like Dubai's DESC ISR and Abu Dhabi's ADHICS. Macksofy delivers VAPT, managed SOC, and compliance readiness across the UAE and wider GCC from its India base.",
  },
  "city:dubai": {
    q: "Why do Dubai businesses need a cybersecurity partner?",
    a: "Dubai's finance, trade, and technology sectors operate under UAE federal PDPL and the Dubai Electronic Security Center's ISR, with DIFC firms facing additional data-protection rules. Macksofy delivers VAPT, managed SOC, and DESC/PDPL compliance readiness to Dubai enterprises.",
  },
  "city:abu-dhabi": {
    q: "Why do Abu Dhabi businesses need a cybersecurity partner?",
    a: "Abu Dhabi's economy is anchored in government, energy, and healthcare — sectors governed by NESA/UAE IAS, ADHICS for health data, and critical-infrastructure obligations. Macksofy delivers VAPT, OT/ICS security, managed SOC, and ADHICS/NESA readiness to Abu Dhabi organizations.",
  },

  // ─────────────────────────── COURSES (21) ───────────────────────────
  "course:ceh": {
    q: "What is the CEH certification?",
    a: "The Certified Ethical Hacker (CEH v13, EC-Council) is a foundational credential that teaches you to think and act like an attacker across the five phases of hacking, now with an AI-driven track. As an EC-Council Accredited Training Center, Macksofy runs it as a classroom and live-online ethical hacking course in Mumbai, with hands-on labs.",
    detail: "CEH v13 is EC-Council's Certified Ethical Hacker programme. EC-Council lists 20 modules, 221 hands-on labs, more than 550 attack techniques and over 4,000 hacking and security tools, organised around the five phases of ethical hacking (reconnaissance, scanning, gaining access, maintaining access and covering tracks), with AI-assisted techniques integrated across the modules. The exam (312-50) is 125 multiple-choice questions in four hours; EC-Council also offers a separate six-hour CEH Practical exam of 20 real-world challenges. Macksofy is an EC-Council Accredited Training Center and runs the course as 40 hours of training, either as a 5-day intensive or across 8 weekends, at its Mumbai BKC centre or live online, with official EC-Council courseware, lab access and one exam voucher. The course fee is ₹50,000. CEH is a foundational credential for people moving into security who want a recognised grounding in attacker techniques.",
  },
  "course:ceh-practical": {
    q: "What is the CEH Practical exam?",
    a: "CEH Practical is EC-Council's hands-on, proctored exam where you demonstrate real attack skills against live targets in a lab — proving the CEH knowledge rather than just recalling it. Macksofy, an EC-Council Accredited Training Center, prepares you for CEH Practical with guided lab practice.",
  },
  "course:chfi": {
    q: "What is the CHFI certification?",
    a: "The Computer Hacking Forensic Investigator (CHFI, EC-Council) certifies your ability to detect and investigate cyberattacks and gather court-admissible digital evidence. As an EC-Council Accredited Training Center, Macksofy delivers CHFI with hands-on forensics labs in India.",
  },
  "course:ctia": {
    q: "What is the CTIA certification?",
    a: "The Certified Threat Intelligence Analyst (CTIA, EC-Council) teaches the structured process of collecting, analysing, and operationalizing cyber threat intelligence. As an EC-Council Accredited Training Center, Macksofy delivers CTIA to SOC analysts and threat-intel practitioners in India.",
  },
  "course:csa": {
    q: "What is the EC-Council CSA certification?",
    a: "The Certified SOC Analyst (CSA, EC-Council) is an entry-to-intermediate credential for Tier I–II Security Operations Center analysts, covering SIEM, log analysis, and incident triage. As an EC-Council Accredited Training Center, Macksofy delivers CSA with live-SOC lab practice in India.",
  },
  "course:cpent": {
    q: "What is the CPENT certification?",
    a: "The Certified Penetration Testing Professional (CPENT, EC-Council) is an advanced, fully hands-on pentesting credential covering enterprise networks, IoT, OT/SCADA, and binary exploitation on a live range. As an EC-Council Accredited Training Center, Macksofy delivers CPENT in India.",
  },
  "course:sec-100-cybercore": {
    q: "What is SEC-100 CyberCore?",
    a: "SEC-100 CyberCore (Offensive Security) is a foundational certification covering core security concepts, networking, and defensive basics — an entry point before OSCP-level training. Macksofy runs an exam-prep bootcamp for SEC-100 CyberCore with hands-on mentoring in India.",
  },
  "course:oscp": {
    q: "What is the OSCP certification?",
    a: "The Offensive Security Certified Professional (OSCP) is the industry's benchmark hands-on penetration-testing certification, earned by compromising machines in a 24-hour proctored lab exam. Macksofy runs an intensive OSCP exam-prep bootcamp with 60+ hours of mentor-led labs in India.",
  },
  "course:osep": {
    q: "What is the OSEP certification?",
    a: "The Offensive Security Experienced Penetration Tester (OSEP) is an advanced credential in evading defences, bypassing antivirus/EDR, and compromising hardened Active Directory environments. Macksofy runs an OSEP exam-prep bootcamp for experienced pentesters in India.",
  },
  "course:osai": {
    q: "What is the OSAI certification?",
    a: "The Offensive Security AI Red Teamer (OSAI) is Offensive Security's certification for attacking AI-enabled systems, earned through the 24-hour practical exam of the AI-300 Advanced AI Red Teaming course. It covers AI reconnaissance, LLM agents, multi-agent and A2A protocols, RAG pipelines, embeddings, MCP tool surfaces, AI/ML supply chain and AI infrastructure. Macksofy runs an OSAI exam-prep bootcamp in India built around the LearnToExploit Model Attack & Red Teaming lab track.",
  },
  "course:oswe": {
    q: "What is the OSWE certification?",
    a: "The Offensive Security Web Expert (OSWE) is an advanced white-box web-application security certification focused on source-code review and chaining vulnerabilities into working exploits. Macksofy runs an OSWE exam-prep bootcamp with hands-on web-exploitation labs in India.",
  },
  "course:oswa": {
    q: "What is the OSWA certification?",
    a: "The Offensive Security Web Assessor (OSWA) certifies black-box web-application assessment skills — finding and exploiting common web vulnerabilities without source access. Macksofy runs an OSWA exam-prep bootcamp with practical web-testing labs in India.",
  },
  "course:oswp": {
    q: "What is the OSWP certification?",
    a: "The Offensive Security Wireless Professional (OSWP) certifies practical Wi-Fi attack skills — cracking WEP/WPA and attacking wireless infrastructure. Macksofy runs an OSWP exam-prep bootcamp with hands-on wireless labs in India.",
  },
  "course:osda": {
    q: "What is the OSDA certification?",
    a: "The Offensive Security Defense Analyst (OSDA) certifies blue-team detection skills — using SIEM and telemetry to detect and analyse attacks across the kill chain. Macksofy runs an OSDA (SOC-200) exam-prep bootcamp with live detection labs in India.",
  },
  "course:osed": {
    q: "What is the OSED certification?",
    a: "The Offensive Security Exploit Developer (OSED) certifies Windows exploit-development skills — stack overflows, bypassing mitigations, and writing custom shellcode. Macksofy runs an OSED exam-prep bootcamp for aspiring exploit developers in India.",
  },
  "course:osmr": {
    q: "What is the OSMR certification?",
    a: "The Offensive Security macOS Researcher (OSMR) certifies advanced macOS exploitation and security-research skills. Macksofy runs an OSMR exam-prep bootcamp for experienced researchers targeting Apple platforms in India.",
  },
  "course:cysa-plus": {
    q: "What is the CompTIA CySA+ certification?",
    a: "CompTIA CySA+ (Cybersecurity Analyst) is an intermediate, hands-on credential focused on threat detection, behavioural analytics, and incident response for SOC roles. Macksofy delivers CySA+ training with practical labs in India.",
  },
  "course:linux-plus": {
    q: "What is the CompTIA Linux+ certification?",
    a: "CompTIA Linux+ validates the Linux administration, scripting, and security skills that underpin most security and DevOps work. Macksofy delivers Linux+ training with hands-on command-line labs in India.",
  },
  "course:server-plus": {
    q: "What is the CompTIA Server+ certification?",
    a: "CompTIA Server+ validates server hardware, administration, virtualization, and disaster-recovery skills for on-prem and hybrid environments. Macksofy delivers Server+ training with practical labs in India.",
  },
  "course:soc-analyst": {
    q: "What is Macksofy's SOC Analyst program?",
    a: "A SOC Analyst monitors security telemetry, triages alerts, and responds to incidents in a Security Operations Center. Macksofy's SOC Analyst program is a job-focused, hands-on track on Wazuh, ELK, and Splunk with detection and triage labs, plus placement support, delivered in India.",
  },
  "course:web-application-security": {
    q: "What is web application security training?",
    a: "Web application security training teaches you to find and exploit the OWASP Top 10 and business-logic flaws in real web apps, hands-on. Macksofy's program takes learners from fundamentals to professional web-pentest skill with guided labs and mentoring in India.",
  },
  "course:corporate-training": {
    q: "What is corporate cybersecurity training?",
    a: "Corporate cybersecurity training upskills a company's employees or security team — from security awareness for all staff to hands-on technical training for engineers. Macksofy designs customized corporate programs (secure coding, SOC onboarding, cloud, OT/ICS and security awareness) delivered on-site or virtual across India and the UAE.",
    detail: "Macksofy's corporate cybersecurity training is customized for each organisation rather than taught from a fixed syllabus. Programmes combine tracks: secure coding for developers, DevSecOps and CI/CD security, SOC onboarding for new analysts, executive cyber resilience, specialist squads, cloud security across AWS, Azure and GCP, OT and ICS security for plant and engineering teams, and security awareness for all staff. Each technical track draws on the matching consulting practice, such as source code review, managed SOC, red teaming or cloud security, so the material reflects work the team does for clients. Programmes can be run for all staff or for specific teams, and are delivered on-site or virtually across India and the UAE. Typical uses are bringing new SOC analysts up to speed, raising secure-coding standards in development teams, and meeting the security awareness requirements of frameworks such as ISO 27001.",
  },

  // ─────────────────────────── BLOG (money-query posts) ───────────────────────────
  // Definition-first answers to each post's core query, for AI Overviews /
  // Perplexity / featured snippets. Keyed blog:<slug>.
  "blog:abdm-m1-wasa-audit-guide-2026": {
    q: "What is an ABDM M1 WASA audit?",
    a: "An ABDM M1 WASA audit is a Web Application Security Assessment of a digital-health application, performed by a CERT-In empanelled auditor, that an integrator submits to India's National Health Authority before receiving ABDM production access. It covers the ABHA, consent-manager and record-exchange flows alongside standard OWASP web and API security testing. Macksofy is CERT-In empanelled.",
  },
  "blog:wasa-audit-checklist-owasp-asvs-2027": {
    q: "What should be on a WASA audit checklist?",
    a: "A WASA audit checklist covers authentication and rate limiting, CSPRNG session and JWT handling, server-side API authorization (BOLA/IDOR), TLS and security headers, cloud metadata/storage isolation, AI/LLM prompt-injection controls, and environment parity documentation for the signed safe-to-host certificate.",
  },
  "blog:wasa-vs-vapt-cert-in-audit-india-2027": {
    q: "What is the difference between a WASA audit and VAPT?",
    a: "A WASA (Web Application Security Assessment) evaluates web app and API design integrity against OWASP ASVS and produces a framework-mapped or safe-to-host certificate, whereas general VAPT covers broader network, cloud, and endpoint infrastructure. In India, regulated WASA and safe-to-host certificates must be issued by a CERT-In empanelled auditor such as Macksofy.",
  },
  // Standalone landing pages. `page:` joins the existing hub:/product: kinds.
  "page:ceh-v13-training": {
    q: "What is CEH v13 training?",
    a: "CEH v13 training prepares you for EC-Council's Certified Ethical Hacker certification — 20 modules covering reconnaissance through cloud, IoT and cryptography, with 221 hands-on labs and AI-assisted testing workflows. Macksofy delivers it live across India as an EC-Council Accredited Training Center, including the 312-50 exam voucher.",
  },
  "blog:cert-in-empanelment-process-2026": {
    q: "What is the CERT-In empanelment process?",
    a: "CERT-In empanelment is an annual selection run by India's national CERT under MeitY. Organisations apply between 1 July and 30 September, then clear a documentation review, an offline practical skill test, a live VA/PT test on CERT-In's own testbed — both requiring 90% — a personal interaction session, and government background verification. Empanelment then runs three years.",
  },
  "blog:penetration-testing-vapt-guide-india-2026": {
    q: "What is the difference between VAPT and penetration testing?",
    a: "VAPT bundles two activities: a vulnerability assessment scans broadly for known weaknesses, while penetration testing manually exploits them to prove real business impact. Penetration testing is the deeper, expert-led half. Indian regulators and CERT-In-format reports expect both. Macksofy delivers combined VAPT with proof-of-concept exploits and a free remediation retest across India.",
  },
  "blog:cert-in-empanelled-audit-guide-2026": {
    q: "What is a CERT-In empanelled audit?",
    a: "A CERT-In empanelled audit is a security assessment performed by an auditing organisation formally approved by India's national cyber agency, CERT-In. Regulators, tenders, and the 2022 directions frequently require one. Macksofy is a CERT-In empanelled auditor and delivers VAPT and compliance audits in the CERT-In report format across India.",
  },
  "blog:cyber-security-companies-in-mumbai-india-2026": {
    q: "How do you choose a cybersecurity company in Mumbai or India?",
    a: "Start by verifying CERT-In empanelment on the official cert-in.org.in list, then check sector experience (BFSI, fintech), the report format, and whether a remediation retest is included. Macksofy is a CERT-In empanelled firm delivering VAPT, managed SOC, and RBI/SEBI-aligned audits to Mumbai and pan-India enterprises.",
  },
  "blog:ceh-v13-ai-training-india-2026": {
    q: "What is the CEH v13 syllabus?",
    a: "The CEH v13 syllabus is EC-Council's 20-module curriculum following the five phases of ethical hacking — reconnaissance, scanning, gaining access, maintaining access and covering tracks. It runs from footprinting and system hacking through web, wireless, mobile, IoT/OT, cloud and cryptography, with AI threaded across modules rather than added as one. Macksofy is an EC-Council Accredited Training Center.",
  },
  // Repointed 2026-08-12 from Mumbai-training intent to the cost question.
  // GSC: 62% of this URL's impressions are national OSCP-cost queries at
  // position 7-11 earning zero clicks; Mumbai is 6.6%. Same repoint as the
  // CEH syllabus fix in cc77cb9 — serve the intent the page actually ranks for.
  "blog:oscp-training-in-mumbai-2026": {
    // Retargeted 2026-10-16 (two-site plan): cost intent now belongs to the
    // training site; this page answers the Mumbai training question.
    q: "How does OSCP training work in Mumbai?",
    a: "Most Mumbai candidates pair Offensive Security's PEN-200 course and labs with a mentor-led bootcamp. Macksofy's runs as a 12-week hybrid programme alongside the 90-day Offensive Security lab, ending in the 24-hour hands-on exam and a 24-hour reporting window. The deciding choice is the Offensive Security plan: Learn One includes a second exam attempt, the Course + Cert Bundle does not.",
  },
  "blog:soc-analyst-training-india-2026": {
    q: "Which SOC analyst certification is best in India — CSA, SOC-200, or CySA+?",
    a: "There is no single best: EC-Council's CSA suits absolute beginners, Offensive Security's SOC-200 (OSDA) is the most hands-on detection credential, and CompTIA CySA+ is widely recognised by employers. The right pick depends on your experience and target role. Macksofy runs job-focused SOC analyst training on Wazuh, ELK, and Splunk in India.",
  },
  "blog:offsec-learn-one-india-pricing-roi-2026": {
    q: "Is Offensive Security Learn One worth it in India?",
    a: "Offensive Security Learn One is a one-year subscription bundling a course, exam attempts, and lab time — cost-effective if you certify within twelve months, since its ROI depends on finishing inside that window. Macksofy pairs Offensive Security pathways with mentor-led bootcamps in India to help learners complete the exam before the subscription lapses.",
  },
  "blog:red-team-certifications-india-2026": {
    q: "OSEP vs CRTO vs CRTP — which red team certification is best?",
    a: "CRTP teaches Active Directory attack fundamentals and lists at $249, CRTO covers command-and-control and evasion tradecraft at £399, and OSEP is the most advanced, covering AV/EDR bypass and hardened AD at $1,749. Beginners usually start with CRTP; experienced testers target OSEP. Macksofy runs red-team certification bootcamps aligned to MITRE ATT&CK in India.",
  },
  "blog:top-10-penetration-testing-tools-2026": {
    q: "What penetration testing tools should every pentester master?",
    a: "The core pentesting toolkit spans Nmap for discovery, Burp Suite for web testing, Metasploit for exploitation, BloodHound and Impacket for Active Directory, and Wireshark for traffic analysis — used within the OWASP and NIST SP 800-115 methodologies. Macksofy trains these tools hands-on in its ethical-hacking and OSCP bootcamps in India.",
  },
  "blog:best-laptops-cybersecurity-students-india-2026": {
    q: "What laptop specs do cybersecurity students need in India?",
    a: "For running virtual machines and security labs, target at least 16GB RAM (32GB preferred), a modern multi-core CPU with hardware virtualization, and a 512GB+ SSD; battery life and Linux compatibility matter for fieldwork. This guide ranks the best options across budgets in India for 2026.",
  },

  // ── Certification comparisons ──
  // Comparison posts lead with the differentiator rather than a definition:
  // the query being answered is "which one", so the extractable answer is a
  // verdict. Same pattern as blog:red-team-certifications-india-2026 above.
  // Offensive Security credentials are always described as exam-prep bootcamps — Macksofy
  // is not an Offensive Security partner or authorised training centre.
  "blog:oswe-vs-oscp": {
    q: "OSWE vs OSCP — which Offensive Security certification should you take?",
    a: "OSCP is the broad, benchmark hands-on penetration-testing certification covering networks and Active Directory; OSWE is a specialist white-box web-application exploitation certification that requires reading source code. Most candidates take OSCP first, then OSWE to specialise in appsec. Macksofy runs mentor-led OSCP and OSWE exam-prep bootcamps across India.",
  },
  "blog:osep-vs-oscp": {
    q: "OSEP vs OSCP — which should you take for a red team career?",
    a: "OSCP proves foundational hands-on exploitation and is the usual starting point; OSEP is the advanced follow-on covering antivirus and EDR evasion, phishing, and hardened Active Directory. OSEP assumes you already hold OSCP-level skills. Macksofy runs mentor-led OSCP and OSEP exam-prep bootcamps for red-team careers across India.",
  },
  "blog:crto-vs-oscp-honest-comparison-2026": {
    q: "CRTO vs OSCP — which should you take first?",
    a: "OSCP teaches broad hands-on exploitation and is the credential Indian job listings recognise most; CRTO focuses on modern command-and-control, evasion, and Active Directory tradecraft in an open-book lab exam. Most candidates take OSCP first. Macksofy runs mentor-led OSCP and red-team exam-prep bootcamps across India.",
  },
  "blog:cpts-vs-oscp-certification-comparison-india-2026": {
    q: "CPTS vs OSCP — which pentest certification should you take?",
    a: "OSCP is the certification Indian employers name most often in job listings; Hack The Box's CPTS is cheaper, longer, and widely considered more technically thorough, but carries less weight with HR filters. Choose OSCP for hiring signal, CPTS for depth. Macksofy runs mentor-led OSCP exam-prep bootcamps across India.",
  },
  "blog:crtp-vs-crte-certification-guide-india-2026": {
    q: "CRTP vs CRTE — which Active Directory certification comes first?",
    a: "CRTP teaches Active Directory attack fundamentals — enumeration, Kerberos abuse, and domain privilege escalation — and is the usual starting point; CRTE is the harder follow-on covering forest-level attacks and defence evasion across a larger lab. Take CRTP first. Macksofy runs Active Directory red-team bootcamps aligned to MITRE ATT&CK in India.",
  },
  "blog:oscp-plus-vs-oscp-2026": {
    q: "What is the difference between OSCP and OSCP+?",
    a: "OSCP+ is the same exam with a currency requirement: Offensive Security rebranded the credential in late 2024 so OSCP+ lapses after three years unless renewed through continuing education, while plain OSCP stays lifetime but undated. The exam itself expanded Active Directory and dropped buffer overflow. Macksofy runs OSCP exam-prep bootcamps in India.",
  },
  "blog:oscp-vs-ceh-india-2026": {
    q: "OSCP vs CEH — which certification should you take in India?",
    a: "CEH is a broad multiple-choice credential that clears HR filters and government eligibility criteria; OSCP is a 24-hour hands-on exam that proves practical exploitation skill and carries more weight with technical interviewers. Many Indian candidates take CEH first. Macksofy delivers CEH training and OSCP exam-prep bootcamps in India.",
  },
  "blog:ecih-vs-gcih-incident-handler-certification-2026": {
    q: "ECIH vs GCIH — which incident handler certification is better?",
    a: "GCIH, from SANS/GIAC, is the more respected and far more expensive incident-handling credential, while EC-Council's ECIH costs a fraction of it and is more accessible to early-career Indian candidates. Budget usually decides. Macksofy, an EC-Council Accredited Training Center, delivers ECIH with hands-on labs in India.",
  },
  "blog:osda-exam-tips-2026": {
    q: "How hard is the OSDA exam and how do you pass it?",
    a: "OSDA is Offensive Security's SOC-200 defensive certification, earned in a proctored exam where you detect and reconstruct attacker activity from logs rather than exploit systems. Passing turns on a disciplined query workflow in Splunk and ELK, and on documenting the full attack chain. Macksofy runs mentor-led SOC-200 exam-prep bootcamps in India.",
  },

  // ── Service and engagement comparisons ──
  "blog:red-team-vs-penetration-testing-2026": {
    q: "What is the difference between red teaming and penetration testing?",
    a: "A penetration test finds and exploits as many vulnerabilities as it can inside a defined scope over a fixed window; a red team is goal-based and stealthy, testing whether your detection and response actually work while reaching a single objective. Macksofy delivers both, scoped to CERT-In and RBI expectations across India.",
  },
  "blog:vapt-vs-red-team-2026": {
    q: "Should you buy VAPT or a red team engagement?",
    a: "Buy VAPT when you need coverage and an auditable finding list for CERT-In, RBI, or SEBI; buy a red team when you already patch reliably and need to test whether your SOC detects and responds. Maturity decides, not budget. Macksofy delivers both with CERT-In-format reporting for Indian BFSI procurement.",
  },
  "blog:mdr-vs-mssp-2026": {
    q: "What is the difference between MDR and MSSP?",
    a: "An MSSP manages and monitors your security tools and forwards alerts to you; MDR adds the outcome — a provider-run team that investigates, triages, and actively contains threats, usually on its own detection stack. MDR costs more and carries response SLAs. Macksofy builds and runs managed SOC services for Indian enterprises.",
  },
  "blog:cert-in-empanelled-vs-iso-27001-2026": {
    q: "CERT-In empanelled VAPT vs ISO 27001 — what does each prove?",
    a: "They prove different things. A CERT-In empanelled VAPT is a point-in-time technical test showing whether your systems can actually be exploited; ISO 27001 certifies that your information security management system is designed and operating. Most regulated Indian firms need both. Macksofy is CERT-In empanelled and delivers ISO 27001 readiness audits.",
  },
  "blog:cspm-vs-cnapp-india-2026": {
    q: "What is the difference between CSPM, CWPP, and CNAPP?",
    a: "CSPM finds misconfigurations in your cloud control plane, CWPP protects running workloads, and CIEM controls entitlements. CNAPP is the consolidated platform that combines all three and correlates their findings into one prioritised risk view. Start with CSPM. Macksofy delivers cloud security assessments across AWS, Azure, and GCP for Indian enterprises.",
  },
  "blog:vciso-buyers-guide-india-2026": {
    q: "What is a vCISO and when do you need one?",
    a: "A virtual CISO is an experienced security leader engaged part-time to own strategy, risk, and regulatory readiness without a full-time hire. It suits organisations facing RBI, SEBI, DPDP, or CERT-In expectations but lacking the volume of work to justify a permanent CISO. Macksofy provides vCISO engagements across India and the UAE.",
  },

  // ── Indian regulation and compliance ──
  "blog:cert-in-cyber-security-audit-policy-guidelines-2025": {
    q: "What are CERT-In's Cyber Security Audit Policy Guidelines?",
    a: "CERT-In's Comprehensive Cyber Security Audit Policy Guidelines, Version 1.0 of 25 July 2025, standardise how empanelled audits in India are scoped, scored, and reported, setting common expectations for auditors and auditees alike. Macksofy is a CERT-In empanelled auditor and delivers audits in the prescribed CERT-In report format across India.",
  },
  "blog:cert-in-12-hour-patch-mandate-ai-exploitation-2026": {
    q: "What is CERT-In's 12-hour patch mandate?",
    a: "CERT-In's May 2026 AI Threat Landscape guidance sets an indicative twelve-hour window to remediate actively exploited vulnerabilities on internet-facing systems, with longer tiers for lower-severity issues. It is guidance calibrated to AI-accelerated exploitation, not a binding rule. Macksofy is a CERT-In empanelled auditor supporting vulnerability management programmes in India.",
  },
  "blog:rbi-csf-vs-sebi-cscrf-2026": {
    q: "RBI CSF vs SEBI CSCRF — which framework applies to you?",
    a: "Your regulator decides. Banks, NBFCs, and other RBI-supervised entities follow the RBI Cyber Security Framework, while SEBI-regulated entities — brokers, AMCs, and market infrastructure institutions — follow CSCRF. Dual-regulated groups must satisfy both. Macksofy delivers RBI- and SEBI-aligned audits and VAPT for Indian BFSI.",
  },
  "blog:rbi-it-governance-readiness-checklist-2026": {
    q: "What does the RBI IT Governance Master Direction require?",
    a: "In force since April 2024, it requires RBI-regulated entities to run a board-level IT Strategy Committee, keep the CISO reporting line independent of IT operations, document patch and change management, test business continuity and disaster recovery, and commission periodic information systems audit. Macksofy delivers RBI-aligned IT governance readiness audits in India.",
  },
  "blog:sebi-cscrf-compliance-readiness-2026": {
    q: "What is the SEBI CSCRF and who must comply?",
    a: "The Cybersecurity and Cyber Resilience Framework is SEBI's consolidated security mandate for all Regulated Entities — brokers, AMCs, market infrastructure institutions, and more — applying graded obligations by entity size, with a Cyber Capability Index, SOC coverage, periodic VAPT, and SBOM requirements. Macksofy delivers SEBI CSCRF readiness audits and VAPT in India.",
  },
  "blog:zero-trust-indian-banks-rbi-itgf-2026": {
    q: "How does Zero Trust map to the RBI IT Governance Framework?",
    a: "Zero Trust is not named in the RBI IT Governance Framework, but its pillars map onto obligations the Framework already imposes — identity and access management, device hygiene, network segmentation, application control, and data protection. Banks can adopt it as one route to those controls. Macksofy delivers RBI-aligned security architecture reviews in India.",
  },
  "blog:ransomware-readiness-bfsi-india-2026": {
    q: "How should Indian banks prepare for ransomware?",
    a: "Ransomware readiness for Indian BFSI rests on four things: prevention through patching and privileged-access control, detection through monitored SOC coverage, a rehearsed response that meets CERT-In's six-hour reporting window, and offline, tested backups that survive domain compromise. Macksofy delivers ransomware readiness assessments and managed SOC for Indian BFSI.",
  },

  // ── Data protection ──
  "blog:dpdp-vs-gdpr-2026": {
    q: "What is the difference between India's DPDP Act and GDPR?",
    a: "Both regulate personal data, but DPDP is narrower: it covers only digital personal data, has no separate special-category regime, caps penalties in fixed rupee amounts rather than a share of global turnover, and restricts cross-border transfers by blocklist. Macksofy runs DPDP readiness assessments and data-protection audits for Indian fiduciaries.",
  },
  "blog:dpdp-cross-border-transfer-2026": {
    q: "What does DPDP §16 say about cross-border data transfers?",
    a: "Section 16 of India's DPDP Act permits transferring personal data outside India by default, but lets the Central Government restrict transfers to notified countries — a blocklist, not GDPR's adequacy allowlist. Sectoral rules still apply where stricter. Macksofy runs DPDP readiness assessments and data-residency reviews for Indian SaaS and BFSI.",
  },
  "blog:dpdp-rules-2025-compliance-deadlines": {
    q: "When is the DPDP compliance deadline in India?",
    a: "India's DPDP Rules, 2025 were published on 14 November 2025 and commence in phases: provisions constituting the Data Protection Board applied on notification, Consent Manager obligations at twelve months (around November 2026), and Data Fiduciary obligations in substance at eighteen months (around May 2027), when the Board's penalty powers are fully live. Macksofy runs DPDP readiness and independent data audits in India.",
  },
  "blog:dpdp-significant-data-fiduciary-obligations-2026": {
    q: "What must a Significant Data Fiduciary do under the DPDP Act?",
    a: "A Significant Data Fiduciary is one the Central Government notifies by volume and sensitivity of data handled. On top of every Data Fiduciary duty, it must appoint a Data Protection Officer based in India and answerable to the board, commission an independent data auditor, and run Data Protection Impact Assessments — annually under the DPDP Rules, 2025, ahead of the roughly May 2027 date when Data Fiduciary obligations apply in substance. Macksofy delivers DPDP readiness and data audits.",
  },
  "blog:uae-cybersecurity-compliance-pdpl-nesa-2026": {
    q: "What is the difference between PDPL and NESA in the UAE?",
    a: "They govern different things. The Federal PDPL 2021 is a personal-data privacy law covering consent, data-subject rights, and breach notification; NESA, the UAE Information Assurance Standards, is a security control framework for entities in critical sectors. Most UAE enterprises must satisfy both, plus emirate and free-zone regimes. Macksofy delivers UAE compliance assessments.",
  },

  // ── Cloud and OT ──
  "blog:cloud-misconfigurations-rbi-sebi-audit-2026": {
    q: "Which cloud misconfigurations fail RBI and SEBI audits?",
    a: "The recurring findings are publicly exposed storage, over-permissive IAM roles and unused privileged keys, logging that is disabled or retained too briefly to reconstruct an incident, unencrypted data at rest, and workloads placed outside India against data-residency expectations. Macksofy delivers RBI- and SEBI-aligned cloud audits in India.",
  },
  "blog:multi-cloud-security-bfsi-india-2026": {
    q: "How should Indian BFSI secure a multi-cloud estate?",
    a: "Standardise before you scale: enforce landing-zone guardrails so every new account starts compliant, keep regulated data in Indian regions to satisfy RBI and DPDP, contain identity blast radius so one compromised role cannot cross clouds, and monitor centrally. Macksofy delivers multi-cloud security assessments for Indian banks, NBFCs, and insurers.",
  },
  "blog:ot-ics-security-playbook-india-2026": {
    q: "What is the difference between IT security and OT security?",
    a: "IT security prioritises confidentiality of data; OT security prioritises safety and availability of a physical process, where an unplanned reboot can stop a turbine. That inverts the control set toward passive monitoring, strict segmentation by Purdue level, and change windows measured in months. Macksofy delivers OT and ICS assessments aligned to IEC 62443 in India.",
  },

  // ── Technical guides and references ──
  // No Macksofy line where a service claim would be a stretch — same call as
  // blog:best-laptops-cybersecurity-students-india-2026 above.
  "blog:active-directory-pentest-guide-india-2026": {
    q: "What does an Active Directory penetration test involve?",
    a: "An Active Directory penetration test assesses your domain the way an attacker would — enumerating users and permissions, harvesting credentials, abusing delegation and ACLs, and attempting domain-wide compromise from an assumed-breach position. Macksofy delivers CERT-In-format AD penetration tests for BFSI, government, and enterprise clients across India.",
  },
  "blog:ad-compromise-ir-playbook-indian-bfsi-2026": {
    q: "How should a bank respond to an Active Directory compromise?",
    a: "Treat every domain credential as burned. Contain by isolating domain controllers and cutting attacker access, eradicate by resetting the krbtgt account twice, then rebuild trust before recovery — all while meeting CERT-In's six-hour incident reporting clock. Macksofy provides digital forensics and incident response for Indian BFSI.",
  },
  "blog:mcp-server-security-how-hacked-2026": {
    q: "How do MCP servers get hacked?",
    a: "MCP (Model Context Protocol) servers expose tools to AI agents, and are attacked through tool poisoning, indirect prompt injection, over-broad credentials that let an agent exfiltrate secrets, and unsanitised tool parameters that reach a shell as command injection. This guide sets out the threat model and the controls that mitigate each.",
  },
  "blog:mobile-application-security-testing-guide-india-2026": {
    q: "What is mobile application security testing?",
    a: "Mobile application security testing is the assessment of an Android or iOS app and the backend it calls for exploitable weaknesses: secrets and data on the device, the TLS channel, and the authentication, authorisation and business logic of its APIs. Macksofy tests both platforms manually against OWASP MASVS for clients in India and the UAE, with per-finding proof and a retest.",
  },
  "blog:secure-source-code-review-services-india-2026": {
    q: "What is a secure source code review?",
    a: "A secure source code review is a white-box assessment in which reviewers trace how untrusted input moves through an application's code to the sinks where it can cause harm, confirming which paths are exploitable. Macksofy combines SAST, dependency and secrets scanning with manual review across nine languages for clients in India and the UAE, with human-confirmed findings and a retest.",
  },
  "blog:osai-vs-learntoexploit-model-attack-red-teaming-2026": {
    q: "Which should I do first, OSAI or the LearnToExploit Model Attack & Red Teaming course?",
    a: "Do LearnToExploit first. Its 12 modules and 9 browser labs cover the attack classes behind every Offensive Security AI-300 module plus jailbreaking, output handling and system-prompt extraction, for ₹10,000 with no prerequisites. OSAI then adds depth on multi-agent A2A protocols, embedding inversion and MCP internals, a 24-hour proctored exam and the Offensive Security credential, at roughly ₹1,70,000.",
  },
  "blog:agentic-ai-security-testing-checklist-2026": {
    q: "What is agentic AI security testing?",
    a: "Agentic AI security testing assesses the complete action chain across the model, planner, tools, identity, data, memory, approval gates, and downstream systems. It verifies that malicious instructions, poisoned content, or a compromised component cannot make an AI agent access data or perform actions beyond the user's authority.",
  },
  "blog:top-vapt-companies-india-2026": {
    q: "How should businesses compare VAPT companies in India?",
    a: "Compare VAPT companies using the same written scope and a weighted scorecard for manual testing depth, assigned tester capability, reporting evidence, regulatory fit, safety controls, and retest terms. Verify current CERT-In empanelment directly when required. Macksofy provides comparable VAPT scopes and evidence lists across India.",
  },
  "blog:top-cert-in-empanelled-audit-providers-india-2026": {
    q: "How should businesses compare CERT-In empanelled audit providers?",
    a: "First verify the provider's legal entity on CERT-In's current official panel. Then compare scope expertise, assigned team, regulator mapping, evidence quality, independence, data handling, remediation support, and closure terms. Macksofy structures audits around the relying regulator, required evidence, and submission deadline.",
  },
  "blog:top-managed-soc-providers-india-2026": {
    q: "How should businesses compare managed SOC providers in India?",
    a: "Compare managed SOC providers with the same telemetry inventory and incident scenarios. Score onboarding, detection engineering, investigation quality, response authority, service continuity, reporting, data governance, and exit readiness instead of alert counts or tool logos. Macksofy builds and operates managed SOC services across India and the UAE.",
  },
  "blog:top-red-teaming-companies-india-2026": {
    q: "How should businesses compare red teaming companies in India?",
    a: "Compare red teaming companies on business-objective design, assigned operator depth, rules of engagement, safety governance, threat realism, detection reconciliation, and purple-team transfer. Ask for an anonymised attack narrative and interview the proposed operators. Macksofy runs goal-based adversary simulations mapped to MITRE ATT&CK.",
  },
  "blog:top-ai-security-assessment-companies-india-2026": {
    q: "How should businesses compare AI security assessment companies?",
    a: "Choose a provider that tests the full AI application: models, instructions, RAG, tools, APIs, identity, authorization, memory, approvals, and operations. Compare reproducible impact, remediation depth, and regression handover rather than prompt volume. Macksofy assesses LLM, RAG, and agentic systems across India and the UAE.",
  },
  "blog:windows-ad-attack-cheatsheet-2026": {
    q: "What are the core Active Directory attack techniques?",
    a: "The standard Active Directory attack path runs from unauthenticated recon through Kerberoasting and AS-REP roasting for credentials, then ACL and delegation abuse for lateral movement, and DCSync for domain-wide credential extraction. This cheatsheet collects the working commands for each stage, with detection-evasion notes for authorized testing.",
  },
  "blog:burp-suite-for-beginners-2026": {
    q: "How do you start using Burp Suite as a beginner?",
    a: "Burp Suite is an intercepting proxy for web application testing: install its CA certificate, route browser traffic through the proxy, then use Repeater to modify single requests, Intruder to automate payloads, and Collaborator to catch out-of-band interactions. Macksofy teaches Burp hands-on in its ethical-hacking and OSCP bootcamps in India.",
  },
  "blog:nmap-cheatsheet-2026": {
    q: "Which Nmap flags do penetration testers actually use?",
    a: "The working set is small: -sS for a fast SYN scan, -sV and -O to fingerprint services and operating systems, -p- for full port coverage, --script for NSE checks, -T to tune timing, and -oA to save every output format at once. This reference collects the flags used on real engagements.",
  },
  "blog:cybersecurity-jobs-in-mumbai-2026": {
    q: "What do cybersecurity jobs in Mumbai pay in 2026?",
    a: "Mumbai salaries vary widely by role and credential: SOC analyst roles sit at the entry band, while penetration testers, cloud security engineers, and GRC leads command progressively more, with BFSI employers dominating demand. This guide breaks down the roles, salary bands, hiring companies, and the certification stack that closes interviews fastest.",
  },

  // ─────────────────────────── RESOURCES (18) ───────────────────────────
  // Whitepapers, checklists and cheat sheets under /resources/<slug>. These
  // render inside <PrintLayout>, so the template passes tone="print" — see
  // components/sections/AnswerBox.tsx. Each answers the document's core query
  // rather than describing the document.
  "resource:sebi-cscrf-playbook-2026": {
    q: "How do you prepare for SEBI CSCRF compliance?",
    a: "Preparing for SEBI's Cybersecurity and Cyber Resilience Framework means mapping each control family to the evidence a supervisor will actually ask for — governance records, SOC coverage, VAPT reports, and an SBOM — then closing gaps in priority order. Macksofy delivers SEBI CSCRF readiness audits and VAPT for Regulated Entities in India.",
  },
  "resource:ot-it-segmentation-india-manufacturers": {
    q: "How should manufacturers segment OT from IT networks?",
    a: "Segmentation separates plant control systems from corporate IT so an office compromise cannot reach a PLC — using Purdue-model zones, a screened conduit for traffic that genuinely must cross, and monitoring at the boundary. Macksofy delivers OT and ICS security assessments aligned to IEC 62443 for Indian manufacturers.",
  },
  "resource:mobile-app-security-bfsi-india": {
    q: "What does RBI expect from mobile banking app security?",
    a: "RBI expects mobile banking apps to be tested before release and periodically after, covering insecure local storage, certificate pinning, tamper and root detection, and the APIs behind the app — the OWASP Mobile Top 10 restated as control language. Macksofy delivers CERT-In-format mobile application penetration tests for Indian BFSI.",
  },
  "resource:india-ransomware-landscape-2026": {
    q: "How does ransomware reach Indian organisations?",
    a: "Ransomware reaches Indian organisations mainly through exposed remote access, unpatched internet-facing edge devices, and phishing that harvests a working credential — with manufacturing, healthcare, and BFSI absorbing the highest hit rates. This report sets out the active actors and a six-step preparedness checklist drawn from Macksofy DFIR cases.",
  },
  "resource:cert-in-incident-reporting-checklist": {
    q: "What must you report to CERT-In, and how quickly?",
    a: "CERT-In's 2022 directions require notification of specified cyber incidents within six hours of noticing them — including ransomware, data breaches, unauthorised access, and outages of critical systems — through the prescribed channel. This checklist gives incident commanders that path. Macksofy is a CERT-In empanelled auditor supporting incident reporting in India.",
  },
  "resource:rbi-csf-gap-check-2026": {
    q: "How do you self-assess against the RBI Cyber Security Framework?",
    a: "A gap check converts the RBI Cyber Security Framework circular into plain \"have we?\" questions an internal audit team can work through in a single sitting, covering governance, baseline controls, SOC coverage, incident response, and board reporting. Macksofy delivers RBI-aligned audits and readiness assessments for banks and NBFCs in India.",
  },
  "resource:bola-prevention-checklist": {
    q: "How do you prevent broken object level authorization (BOLA)?",
    a: "BOLA is prevented by anchoring every object lookup to the authenticated caller's ownership rather than trusting an identifier supplied in the request — enforcing the check in the data layer, using unguessable references, and testing every endpoint with a second account. Macksofy validates these controls in API penetration tests.",
  },
  "resource:jwt-pitfalls-cheat-sheet": {
    q: "What are the most common JWT security mistakes?",
    a: "The recurring JWT failures are trusting the token's own alg header, skipping signature verification entirely, not checking issuer, audience, and expiry, using weak or shared signing secrets, and treating unverified claims as authorization. Macksofy tests each of these in API and web application penetration tests.",
  },
  "resource:psexec-detection-cheat-sheet": {
    q: "How do you detect PsExec lateral movement?",
    a: "PsExec leaves a consistent trail — service creation on the target host, named-pipe activity, writes to admin shares, and the matching authentication events. Detection pairs those telemetry sources with rules tuned against the legitimate administrative use that produces most false positives. Macksofy builds detection content like this into the SOCs it runs.",
  },
  "resource:m365-hardening-checklist-india": {
    q: "How do you harden a Microsoft 365 tenant?",
    a: "Hardening Microsoft 365 follows an order of operations: enforce phishing-resistant multi-factor authentication through Conditional Access, disable legacy authentication, enable unified audit logging, tighten anti-phishing and external sharing, then review privileged roles. Macksofy delivers cloud and identity security assessments for Indian BFSI tenants.",
  },
  "resource:yara-rule-writing-cheat-sheet": {
    q: "How do you write an effective YARA rule?",
    a: "A good YARA rule pairs distinctive strings — text, hex, or regex — with a condition specific enough to avoid false positives and cheap enough to scan at volume, anchored on file structure rather than trivially mutable bytes. This cheat sheet covers rule anatomy, condition logic, and performance tuning.",
  },
  "resource:ioc-extraction-methodology": {
    q: "How do you extract indicators of compromise?",
    a: "IOC extraction works in layers: atomic indicators such as hashes and addresses, computed indicators derived from analysis, and behavioural patterns describing attacker technique. Prioritising by the Pyramid of Pain concentrates effort on the indicators costliest for an attacker to change. Macksofy applies this methodology in threat intelligence and DFIR work.",
  },
  "resource:malware-sandbox-detonation-guide-india": {
    q: "How do you analyse malware in a sandbox?",
    a: "Sandbox detonation runs a sample inside an instrumented, isolated environment and records its process, file, registry, and network behaviour using tools such as Cuckoo, CAPE, or ANY.RUN. The main obstacle is anti-analysis evasion, which demands a realistic host. Macksofy delivers malware analysis for Indian SOC and DFIR teams.",
  },
  "resource:ransomware-ir-runbook-india": {
    q: "What should you do in the first hours of a ransomware incident?",
    a: "The first hours decide the outcome: isolate affected systems without destroying volatile evidence, confirm scope and entry vector, preserve logs and disk images, then start CERT-In's six-hour reporting clock alongside any parallel RBI or SEBI obligation. Macksofy provides ransomware incident response across India.",
  },
  "resource:bec-incident-response-runbook": {
    q: "How do you respond to a business email compromise?",
    a: "BEC response starts by revoking sessions and OAuth tokens for the affected mailbox, then hunting malicious inbox rules and forwarding, triaging sign-in logs for the true entry point, and running the financial recall workflow in parallel. Macksofy provides incident response for Microsoft 365 and Google Workspace environments across India.",
  },
  "resource:active-directory-compromise-runbook": {
    q: "How do you recover from an Active Directory compromise?",
    a: "Recovery assumes every domain credential is compromised: contain attacker access, reset the KRBTGT account twice, hunt tier-0 persistence across ACLs, delegation, and certificate templates, then rebuild trust before restoring service. Macksofy provides Active Directory incident response and recovery for Indian organisations.",
  },
  "resource:cert-in-12-hour-patch-mandate": {
    q: "How do you meet CERT-In's 12-hour patching window?",
    a: "Meeting CERT-In's indicative twelve-hour remediation window for actively exploited internet-facing vulnerabilities takes three things in place beforehand: an accurate external attack-surface inventory, a standing emergency-change path, and a monitored feed of exploited-vulnerability advisories. Macksofy is a CERT-In empanelled auditor supporting vulnerability management programmes in India.",
  },
  "resource:cloud-security-india-2026": {
    q: "Who is responsible for security in the cloud?",
    a: "Cloud security is shared. The provider secures the underlying infrastructure, while you remain responsible for identity, configuration, data, and workloads — which is where nearly every breach actually originates, and multi-cloud estates multiply that surface. Macksofy delivers cloud security assessments across AWS, Azure, and GCP for Indian enterprises.",
  },

  // ─────────────────────────── PRODUCTS (2) ───────────────────────────
  // The two product pages show these answers beneath their descriptions.
  "product:pentaudit": {
    q: "What is Pentaudit?",
    a: "Pentaudit is Macksofy's continuous penetration-testing and compliance platform. It runs on-demand VAPT across cloud, web, mobile and API surfaces — on commit, daily or ad hoc — while an always-on engine scores readiness against 12+ frameworks including ISO 27001, SOC 2, PCI-DSS, DPDP, RBI and CERT-In. Data stays resident in Mumbai, Hyderabad, the UAE or on-premises.",
  },
  "product:learn-to-exploit": {
    q: "What is LearnToExploit?",
    a: "LearnToExploit is Macksofy's browser-based cyber range: 360+ deliberately vulnerable labs spanning web, network, Active Directory, cloud, mobile, IoT and AI/LLM exploitation. Each lab is rebuilt from a real misconfiguration found on a paid engagement, with client detail scrubbed, and unlocks a walkthrough covering both the attacker path and the defender view.",
  },

  // ─────────────────────────── HUBS (8) ───────────────────────────
  // Index/hub routes. Deliberately NOT every hub — /privacy, /clients,
  // /awards, /press and /blog are navigational, and an AnswerBox there would
  // be filler. /contact is excluded too: its visible FAQ grid already answers
  // the relevant questions. /training/offsec is an ItemList hub, not a
  // Course. Counts below are asserted against content/*.ts — re-check them if
  // a service, audit, industry, city or glossary term is added.
  "hub:services": {
    q: "What cybersecurity services does Macksofy provide?",
    a: "Macksofy provides 24 cybersecurity services spanning offensive, defensive and managed work — penetration testing, VAPT, red teaming and application security on the attack side; managed SOC, DFIR and threat intelligence on the defence side. Engagements are CERT-In empanelled and run by OSCP, OSWE and OSEP-certified consultants across India and the UAE.",
  },
  "hub:audit": {
    q: "What compliance audits does Macksofy perform?",
    a: "Macksofy performs 35 audit and compliance engagements as a CERT-In empanelled information security auditor under MeitY. Coverage spans Indian regulators (RBI CSF, SEBI CSCRF, IRDAI, UIDAI), GCC frameworks (UAE PDPL, NESA, ADHICS, DESC ISR) and international standards (ISO 27001, SOC 2, PCI-DSS, HIPAA, GDPR).",
  },
  "hub:training": {
    q: "Which cyber security course should you start with in India?",
    a: "Most beginners start with CEH v13 for ethical hacking fundamentals, then move to OSCP if they want a penetration testing career. For defensive roles start with CSA or the SOC Analyst track; for forensics, CHFI. Macksofy teaches all of them live online across India and the UAE, and in classroom at its Mumbai BKC institute.",
  },
  "hub:glossary": {
    q: "What is the Macksofy cybersecurity glossary?",
    a: "The Macksofy glossary defines 111 cybersecurity terms in plain language across ten categories — offensive testing, application and API security, SOC and detection, DFIR, cloud, vulnerability management, OT/ICS, certifications, and India and GCC compliance. Each entry links to the service or audit it relates to, so a definition leads to the work behind it.",
  },
  "hub:industries": {
    q: "Which industries does Macksofy serve?",
    a: "Macksofy runs seven sector practices: BFSI, healthcare and life sciences, SaaS and fintech, manufacturing and OT, government and PSU, energy and utilities, and insurance. Each is staffed by consultants who have worked that vertical's regulators, so methodology and reporting match the audience — whether that is RBI, IRDAI, ADHICS, SOC 2, ISO 27001 or IEC 62443.",
  },
  "hub:locations": {
    q: "Where does Macksofy deliver cybersecurity services?",
    a: "Macksofy is headquartered at SRA Commercial Tower, Bandra Kurla Complex, Mumbai, with a regional office in Ameerpet, Hyderabad and delivery across major Indian cities plus the UAE. Twelve city pages cover the local regulators, industries and services for each location, from Delhi NCR and Bengaluru to Dubai and Abu Dhabi.",
  },
  "hub:case-studies": {
    q: "What are Macksofy's cybersecurity case studies?",
    a: "Macksofy's case studies are long-form, fully anonymised accounts of real engagements — penetration testing, red team, DFIR and cloud security — across BFSI, fintech, telecom, SaaS and manufacturing in India and the UAE. Every finding, timeline and metric comes from the engagement record; only client-identifying detail is removed.",
  },
  "hub:resources": {
    q: "What free cybersecurity resources does Macksofy publish?",
    a: "Macksofy publishes 18 free practitioner resources — 11 whitepapers, 4 checklists and 3 cheat sheets — pulled from real engagement playbooks, covering SEBI CSCRF and CERT-In readiness, ransomware response, OT/IT segmentation, CSPM and Active Directory. Every course brochure sits alongside them. No email gate; whitepapers open as print-ready pages.",
  },

  // ─────────────────────────── CASE STUDIES (8) ───────────────────────────
  // These break the definitional pattern used everywhere else, and that is
  // deliberate. A case study has no "what is X" to answer — the extractable
  // value is the TECHNIQUE, which is a real query ("how quickly can LockBit be
  // contained", "why is a wildcard IAM policy dangerous"). So each `q` asks the
  // generalisable question and each `a` answers it generally FIRST, then cites
  // this engagement as the worked example.
  //
  // ⚠️ ANONYMITY IS LOAD-BEARING. Every case study is published anonymised.
  // Never introduce a detail here that is not already in the entry's own
  // clientType / summary / metrics — no client names, no city-plus-sector
  // combinations narrow enough to identify one company. Figures below are
  // taken from each entry's `metrics` and `findings` arrays verbatim.
  "case-study:listed-fintech-bola-jwt-pentest": {
    q: "How can BOLA and a forged JWT be chained into full data access?",
    a: "Broken object-level authorization lets an attacker read another customer's record by changing an ID in the request; a gateway accepting JWT alg=none lets them forge the token that authorizes it. Chained, the two bypass identity entirely. Macksofy surfaced this in a listed Indian fintech in 4 days, remediated in 9, before its SEBI CSCRF filing.",
  },
  "case-study:gcc-telecom-mobile-app-takeover": {
    q: "How does an insecure deeplink lead to mobile account takeover?",
    a: "An API key left in cleartext shared preferences hands an attacker the credential, and an unvalidated deeplink gives them a way to invoke privileged actions from a link the victim taps. Chained, one SMS click silently takes over an account. Macksofy found this in a GCC telecom's app 2 weeks pre-launch; nothing shipped open.",
  },
  "case-study:listed-bank-red-team-edr-bypass": {
    q: "Can an attacker reach Domain Admin without the SOC raising a ticket?",
    a: "Often yes, which is precisely what a goal-based red team exists to measure. Against a tier-1 listed Indian bank, Macksofy phished in, bypassed EDR, moved laterally and reached Domain Admin in 4 hours 12 minutes with zero SOC tickets raised. 23 detections were then engineered, cutting time-to-detect to 11 minutes.",
  },
  "case-study:maharashtra-manufacturer-lockbit-dfir": {
    q: "How quickly can a LockBit ransomware attack be contained?",
    a: "Containment speed depends on preparation rather than luck. At a 1,400-employee Maharashtra manufacturer, Macksofy was on-site within hours of a 02:14 call and contained a LockBit variant at hour 11; 80% of production was restored from clean backups inside 72 hours. No ransom was paid and no exfiltration was confirmed.",
  },
  "case-study:bangalore-saas-aws-iam-cloud-audit": {
    q: "Why is a wildcard IAM policy on a Lambda role dangerous?",
    a: "A Lambda execution role carrying iam:* on Resource:* can grant itself any permission in the account, making it admin-equivalent however the function is invoked. Macksofy found exactly that during a Bangalore SaaS company's pre-Series-C AWS audit, closed it within the 8-day engagement, and added infrastructure-as-code guardrails so it could not recur.",
  },
  "case-study:bfsi-mnc-bkc-internal-ad-pentest": {
    q: "What is an assumed-breach internal Active Directory pentest?",
    a: "An assumed-breach test starts from one low-privilege user instead of the perimeter, measuring how far an attacker travels once already inside. In a BFSI multinational's Mumbai estate, Macksofy chained NoPac (CVE-2021-42278) with a kerberoastable tier-0 service account to reach Domain Admin in 4 hours during a 15-day engagement.",
  },
  "case-study:listed-bank-iam-zero-trust-mumbai": {
    q: "How do you reduce standing privilege before an RBI inspection?",
    a: "By finding the paths that actually confer privilege, then removing them. Ninety days before an RBI CSITE inspection, Macksofy mapped a Mumbai listed bank's directory with BloodHound and ROADrecon, closed six kerberoastable tier-0 service accounts and an ADCS ESC4 path, and cut standing privilege 78% within 60 days.",
  },
  "case-study:pharma-ransomware-dfir-india-2026": {
    q: "How do you meet CERT-In's 6-hour incident reporting deadline?",
    a: "CERT-In requires reporting within six hours of noticing an incident, so the evidence pipeline and escalation path have to exist beforehand. After an Ahmedabad pharma manufacturer detected ransomware at 03:42, Macksofy filed the CERT-In report in 5 hours 48 minutes, contained by hour 72, and produced a USFDA-inspection-ready evidence pack.",
  },
};

/** Look up a short answer by `"<kind>:<slug>"`. Returns undefined when absent. */
export function getShortAnswer(key: string): ShortAnswer | undefined {
  return SHORT_ANSWERS[key];
}

/**
 * Derive a combo (city × service) short answer from the parent service's
 * short answer. Rationale: the definition of a service is genuinely constant
 * everywhere — only the delivery framing is local — so deriving beats writing
 * 70 near-duplicate hand entries (which would read thinner, not richer). Takes
 * the first sentence of the service answer (its plain-language definition) and
 * appends a city-scoped, geography-neutral delivery line that reads correctly
 * for both Indian and UAE cities. Returns undefined if the service has no base
 * entry, so the combo template simply renders no box.
 */
/**
 * Optional 130-170-word passages for single city x service pages, keyed
 * "<city>:<service>". Written for that page, not derived, so add one only
 * where there is something specific to say about the city.
 */
export const COMBO_DETAILS: Record<string, string> = {
  "mumbai:vapt": "VAPT in Mumbai is bought mostly by regulated financial firms, because the city hosts the bodies they answer to: the Reserve Bank of India's central office at Fort, SEBI's head office in Bandra Kurla Complex, and both the National Stock Exchange and BSE. Banks, NBFCs, brokers, AMCs and fintechs here usually need VAPT reports that can go to those regulators, so scoping follows money-movement flows, such as net-banking authentication, payment rails and trading gateways, rather than a generic checklist. Macksofy runs its VAPT practice from its Bandra Kurla Complex headquarters. Each engagement combines automated scanning across the agreed scope with manual exploitation aligned with the OWASP Top 10 and NIST SP 800-115, scores findings with CVSS plus a business-impact rating, and delivers a report in CERT-In submission format with retesting of fixed findings. The stakes are measurable: IBM's 2025 Cost of a Data Breach study put the average breach in India at a record ₹22 crore.",
  "noida:vapt": "In Noida, the heaviest VAPT duties fall on payment aggregators. RBI's Master Direction asks them for VAPT reports twice a year, and its November 2026 cyber resilience directions require every application to be tested at least annually in logged-in mode. Edtech firms, IT-services companies and data-centre tenants are usually driven by the DPDP Act, client questionnaires or a parent company's standard instead.",
  "pune:vapt": "In Pune, the first question is whether the scope includes a plant. Office systems, web applications and cloud accounts can be tested actively. Controllers, robots and safety systems on a running line cannot, so those are assessed by passive traffic capture, configuration review and a floor walk, with active testing kept for a shutdown or a test bench.",
};

export function getComboDetail(city: string, service: string): string | undefined {
  return COMBO_DETAILS[`${city}:${service}`];
}

export function comboShortAnswer(
  serviceSlug: string,
  serviceShortTitle: string,
  cityName: string
): ShortAnswer | undefined {
  const base = SHORT_ANSWERS[`service:${serviceSlug}`];
  if (!base) return undefined;
  const definition = base.a.split(/(?<=[.?])\s/)[0];
  return {
    q: `What is ${serviceShortTitle} in ${cityName}?`,
    a: `${definition} In ${cityName}, Macksofy scopes and delivers the engagement to local regulators, procurement, and timelines — with proof-of-concept findings, board-ready reporting, and a remediation retest.`,
  };
}
