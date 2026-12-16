/**
 * Authoritative references / standards — outbound-citation library.
 *
 * Purpose (master audit G-4): service and audit pages cite the primary
 * standards and regulator sources they work to — OWASP, MITRE, NIST, CISA,
 * CERT-In, RBI/SEBI, ISO, GCC regulators. Linking out to the entities LLMs and
 * Google already trust is a first-order E-E-A-T / GEO signal: it co-locates
 * Macksofy with the source of truth and gives AI engines a verifiable trail.
 *
 * Two layers:
 *   • REFS — a deduped library of authoritative sources (label + URL + issuer).
 *     URLs are canonical/top-level where a deep link would be fragile — the
 *     co-citation value is in the authoritative DOMAIN, not a brittle path.
 *   • PAGE_REFS — maps `"<kind>:<slug>"` to the ref keys relevant to that page.
 *
 * `referencesFor()` returns [] when a page isn't mapped, so the <References>
 * block renders nothing there (progressive, safe on every template).
 *
 * Keep entries HONEST: only cite a standard the service/audit genuinely works
 * to. Never invent a URL — use the issuer's real domain.
 */

export interface Reference {
  label: string;
  url: string;
  issuer: string;
}

export const REFS: Record<string, Reference> = {
  // OWASP
  "owasp-top-10": { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", issuer: "OWASP" },
  "owasp-api": { label: "OWASP API Security Top 10", url: "https://owasp.org/www-project-api-security/", issuer: "OWASP" },
  "owasp-masvs": { label: "OWASP MASVS (Mobile)", url: "https://mas.owasp.org/MASVS/", issuer: "OWASP" },
  "owasp-code-review": { label: "OWASP Code Review Guide", url: "https://owasp.org/www-project-code-review-guide/", issuer: "OWASP" },
  "owasp-asvs": { label: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", issuer: "OWASP" },
  "owasp-wstg": { label: "OWASP Web Security Testing Guide", url: "https://owasp.org/www-project-web-security-testing-guide/", issuer: "OWASP" },
  "owasp-llm": { label: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/llm-top-10/", issuer: "OWASP" },
  // MITRE
  "mitre-attack": { label: "MITRE ATT&CK", url: "https://attack.mitre.org/", issuer: "MITRE" },
  "mitre-atlas": { label: "MITRE ATLAS", url: "https://atlas.mitre.org/", issuer: "MITRE" },
  "mitre-cwe": { label: "MITRE CWE", url: "https://cwe.mitre.org/", issuer: "MITRE" },
  "mitre-capec": { label: "MITRE CAPEC", url: "https://capec.mitre.org/", issuer: "MITRE" },
  // NIST
  "nist-csf": { label: "NIST Cybersecurity Framework", url: "https://www.nist.gov/cyberframework", issuer: "NIST" },
  "nist-800-115": { label: "NIST SP 800-115 (Security Testing)", url: "https://csrc.nist.gov/pubs/sp/800/115/final", issuer: "NIST" },
  "nist-800-61": { label: "NIST SP 800-61 (Incident Handling)", url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final", issuer: "NIST" },
  "nist-800-53": { label: "NIST SP 800-53 (Controls)", url: "https://csrc.nist.gov/pubs/sp/800/53/r5/final", issuer: "NIST" },
  "nist-800-82": { label: "NIST SP 800-82r3 (OT Security)", url: "https://csrc.nist.gov/pubs/sp/800/82/r3/final", issuer: "NIST" },
  "mitre-ics": { label: "MITRE ATT&CK for ICS", url: "https://attack.mitre.org/matrices/ics/", issuer: "MITRE" },
  "tisax": { label: "TISAX", url: "https://enx.com/en-US/TISAX/", issuer: "ENX Association" },
  "nist-800-207": { label: "NIST SP 800-207 (Zero Trust)", url: "https://csrc.nist.gov/pubs/sp/800/207/final", issuer: "NIST" },
  "nvd": { label: "NIST National Vulnerability Database", url: "https://nvd.nist.gov/", issuer: "NIST" },
  // FIRST
  "cvss": { label: "CVSS (Scoring System)", url: "https://www.first.org/cvss/", issuer: "FIRST" },
  "epss": { label: "EPSS (Exploit Prediction)", url: "https://www.first.org/epss/", issuer: "FIRST" },
  // CISA / CIS
  "cisa-kev": { label: "CISA Known Exploited Vulnerabilities", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", issuer: "CISA" },
  "cis-controls": { label: "CIS Critical Security Controls", url: "https://www.cisecurity.org/controls", issuer: "CIS" },
  // India regulators
  "cert-in": { label: "CERT-In", url: "https://www.cert-in.org.in/", issuer: "CERT-In · MeitY" },
  "cert-in-directions": { label: "CERT-In Directions under section 70B", url: "https://www.cert-in.org.in/Directions70B.jsp", issuer: "CERT-In · MeitY" },
  "dot": { label: "Department of Telecommunications (DoT)", url: "https://dot.gov.in/", issuer: "DoT, Govt. of India" },
  "rbi": { label: "RBI Master Directions", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx", issuer: "Reserve Bank of India" },
  "rbi-pa-md": { label: "Master Direction on Regulation of Payment Aggregators", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896", issuer: "RBI" },
  "rbi-pso-cyber": { label: "Cyber Resilience and Digital Payment Security Controls for non-bank PSOs (2026)", url: "https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13751&Mode=0", issuer: "RBI" },
  "cea": { label: "Central Electricity Authority", url: "https://cea.nic.in/", issuer: "CEA, Ministry of Power" },
  "sebi": { label: "SEBI", url: "https://www.sebi.gov.in/", issuer: "SEBI" },
  "irdai": { label: "IRDAI", url: "https://irdai.gov.in/", issuer: "IRDAI" },
  "meity-dpdp": { label: "DPDP Act 2023 (MeitY)", url: "https://www.meity.gov.in/", issuer: "MeitY, Govt. of India" },
  "nciipc": { label: "NCIIPC", url: "https://nciipc.gov.in/", issuer: "NCIIPC" },
  "abdm": { label: "Ayushman Bharat Digital Mission (ABDM)", url: "https://abdm.gov.in/", issuer: "National Health Authority, Govt. of India" },
  "nha": { label: "National Health Authority", url: "https://nha.gov.in/", issuer: "NHA, Ministry of Health & Family Welfare" },
  "abdm-sandbox": { label: "ABDM Sandbox — integrator onboarding", url: "https://sandbox.abdm.gov.in/", issuer: "National Health Authority" },
  "cert-in-empanel": { label: "CERT-In empanelled auditing organisations", url: "https://www.cert-in.org.in/s2cMainServlet?pageid=CERTEMPANEL", issuer: "CERT-In · MeitY" },
  "cert-in-ai-audit": { label: "CERT-In AI Security Auditing Guidelines v1.0 (PDF)", url: "https://www.cert-in.org.in/PDF/AI_Security_Auditing_Guidelines.pdf", issuer: "CERT-In" },
  "ibm-breach-2025": { label: "Cost of a Data Breach Report 2025: India findings", url: "https://in.newsroom.ibm.com/2025-08-07-India-Records-Highest-Average-Cost-of-a-Data-Breach-IBM", issuer: "IBM" },
  // International standards
  "iso-27001": { label: "ISO/IEC 27001", url: "https://www.iso.org/standard/27001", issuer: "ISO/IEC" },
  "iso-27017": { label: "ISO/IEC 27017 (Cloud)", url: "https://www.iso.org/standard/43757.html", issuer: "ISO/IEC" },
  "iso-27018": { label: "ISO/IEC 27018 (Cloud PII)", url: "https://www.iso.org/standard/76559.html", issuer: "ISO/IEC" },
  "iso-27701": { label: "ISO/IEC 27701 (Privacy)", url: "https://www.iso.org/standard/71670.html", issuer: "ISO/IEC" },
  "iso-42001": { label: "ISO/IEC 42001 (AI)", url: "https://www.iso.org/standard/81230.html", issuer: "ISO/IEC" },
  "nist-ai-rmf": { label: "NIST AI Risk Management Framework (AI RMF 1.0)", url: "https://www.nist.gov/itl/ai-risk-management-framework", issuer: "NIST" },
  "soc2-aicpa": { label: "SOC 2 (AICPA)", url: "https://www.aicpa-cima.com/", issuer: "AICPA" },
  "pci-dss": { label: "PCI DSS", url: "https://www.pcisecuritystandards.org/", issuer: "PCI SSC" },
  "hipaa": { label: "HIPAA (HHS)", url: "https://www.hhs.gov/hipaa/index.html", issuer: "US HHS" },
  "gdpr": { label: "GDPR (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj", issuer: "European Union" },
  "iec-62443": { label: "ISA/IEC 62443 (OT)", url: "https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards", issuer: "ISA / IEC" },
  // GCC regulators
  "sia-uae": { label: "UAE Information Assurance Standards (SIA)", url: "https://sia.gov.ae/", issuer: "UAE SIA (ex-NESA)" },
  "doh-adhics": { label: "ADHICS (Abu Dhabi DoH)", url: "https://www.doh.gov.ae/en/", issuer: "Department of Health, Abu Dhabi" },
  "desc": { label: "DESC (Dubai)", url: "https://www.desc.gov.ae/", issuer: "Dubai Electronic Security Center" },
  "uae-pdpl": { label: "UAE Personal Data Protection Law", url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws", issuer: "UAE Government" },
  "cbuae": { label: "Central Bank of the UAE", url: "https://www.centralbank.ae/", issuer: "CBUAE" },
  "sama": { label: "SAMA (Saudi Central Bank)", url: "https://www.sama.gov.sa/en-us/Pages/default.aspx", issuer: "SAMA" },
  "nca-saudi": { label: "Saudi National Cybersecurity Authority", url: "https://nca.gov.sa/", issuer: "NCA (KSA)" },
  // Training / certification bodies (cited on training + certification-guide pages)
  "ec-council": { label: "EC-Council (CEH · CHFI · CPENT)", url: "https://www.eccouncil.org/", issuer: "EC-Council" },
  "ec-council-ceh": { label: "Certified Ethical Hacker (CEH)", url: "https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/", issuer: "EC-Council" },
  "offsec": { label: "Offensive Security (OSCP · OSEP · OSWE)", url: "https://www.offsec.com/", issuer: "Offensive Security" },
  "comptia": { label: "CompTIA Certifications", url: "https://www.comptia.org/en-us/certifications/", issuer: "CompTIA" },
  "offsec-soc-200": { label: "SOC-200: Security Operations and Defensive Analysis", url: "https://www.offsec.com/courses/soc-200/", issuer: "Offensive Security" },
  "portswigger-web-security": { label: "Web Security Academy", url: "https://portswigger.net/web-security", issuer: "PortSwigger" },
  "ec-council-ecih": { label: "EC-Council Certified Incident Handler", url: "https://www.eccouncil.org/train-certify/ec-council-certified-incident-handler-ecih/", issuer: "EC-Council" },
  "giac-gcih": { label: "GIAC Certified Incident Handler", url: "https://www.giac.org/certifications/certified-incident-handler-gcih/", issuer: "GIAC" },
  "microsoft-ad-security": { label: "Best practices for securing Active Directory", url: "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory", issuer: "Microsoft Learn" },
};

/** Which references apply to each money page. Keys: `"<kind>:<slug>"`. */
export const PAGE_REFS: Record<string, string[]> = {
  // ── Services ──
  "service:penetration-testing": ["nist-800-115", "owasp-wstg", "cvss", "cert-in"],
  "service:vapt": ["owasp-top-10", "nist-800-115", "cvss", "cert-in", "ibm-breach-2025"],
  "service:managed-soc": ["mitre-attack", "nist-csf", "cisa-kev", "cert-in-directions"],
  "service:web-application-security": ["owasp-top-10", "owasp-wstg", "owasp-asvs", "cvss"],
  "service:api-security": ["owasp-api", "owasp-asvs", "cvss"],
  "service:mobile-application-security": ["owasp-masvs", "owasp-top-10", "cvss"],
  "service:cloud-security": ["cis-controls", "nist-csf", "iso-27017", "owasp-top-10"],
  "service:red-teaming": ["mitre-attack", "nist-800-115", "cisa-kev"],
  "service:digital-forensics-incident-response": ["nist-800-61", "cert-in", "mitre-attack"],
  "service:malware-analysis": ["mitre-attack", "nvd", "cisa-kev"],
  "service:threat-intelligence": ["mitre-attack", "mitre-capec", "cisa-kev"],
  "service:iot-ot-security": ["iec-62443", "nist-csf", "nciipc"],
  "service:source-code-review": ["owasp-asvs", "mitre-cwe", "owasp-top-10"],
  "service:managed-security-services": ["nist-csf", "mitre-attack", "cisa-kev"],
  "service:vciso": ["nist-csf", "iso-27001", "rbi"],
  "service:purple-teaming": ["mitre-attack", "nist-800-115"],
  "service:network-pentesting": ["nist-800-115", "cvss", "cert-in"],
  "service:wireless-pentesting": ["nist-800-115", "owasp-wstg"],
  "service:ai-pentesting": ["owasp-llm", "mitre-atlas", "cert-in-ai-audit", "nist-ai-rmf"],
  "service:identity-security-zero-trust": ["nist-800-207", "nist-csf", "cis-controls"],
  "service:network-security-architecture": ["nist-800-207", "iec-62443", "cis-controls"],
  "service:phishing-simulation": ["mitre-attack", "nist-csf", "cisa-kev"],
  "service:annual-security-program": ["nist-csf", "iso-27001", "cert-in"],
  // ── City × service pages (fall back to the service's list when unmapped) ──
  "combo:noida:vapt": ["rbi-pa-md", "rbi-pso-cyber", "cert-in", "owasp-api", "nist-800-115", "cvss", "epss", "meity-dpdp"],
  "combo:pune:vapt": ["cert-in", "iec-62443", "nist-800-82", "tisax", "sebi", "nist-800-115", "cvss", "epss"],
  // ── Audits ──
  "audit:cybersecurity-audit": ["cert-in", "iso-27001", "nist-csf"],
  "audit:compliance-audit": ["iso-27001", "cert-in", "nist-csf"],
  "audit:risk-assessment": ["iso-27001", "nist-csf", "nist-800-53"],
  "audit:cert-in-empanelled-audit": ["cert-in-empanel", "cert-in", "cvss", "owasp-top-10"],
  "audit:rbi-csf": ["rbi", "cert-in", "iso-27001"],
  "audit:sebi-cscrf": ["sebi", "cert-in", "iso-27001"],
  "audit:sebi-sar": ["sebi", "cert-in"],
  "audit:irdai-compliance": ["irdai", "cert-in"],
  "audit:dpdp-act": ["meity-dpdp", "iso-27701"],
  "audit:cicra": ["nist-csf", "cert-in"],
  "audit:regulatory-vapt": ["cert-in", "owasp-top-10", "cvss"],
  "audit:iso-27001": ["iso-27001"],
  "audit:iso-27017": ["iso-27017", "iso-27001"],
  "audit:iso-27018": ["iso-27018", "iso-27001"],
  "audit:iso-27701": ["iso-27701", "iso-27001"],
  "audit:iso-42001": ["iso-42001", "iso-27001"],
  "audit:soc-2": ["soc2-aicpa", "iso-27001"],
  "audit:nist-csf": ["nist-csf", "nist-800-53"],
  "audit:pci-dss": ["pci-dss"],
  "audit:hipaa": ["hipaa"],
  "audit:gdpr": ["gdpr", "iso-27701"],
  "audit:rbi-digital-lending": ["rbi", "cert-in"],
  "audit:rbi-it-governance": ["rbi"],
  "audit:rbi-it-outsourcing": ["rbi"],
  "audit:sebi-mii": ["sebi"],
  "audit:dpdp-sdf": ["meity-dpdp"],
  "audit:uae-pdpl": ["uae-pdpl"],
  "audit:nesa-uae-ias": ["sia-uae"],
  "audit:adhics": ["doh-adhics", "sia-uae"],
  "audit:desc-isr": ["desc"],
  "audit:sama-csf": ["sama"],
  "audit:cbuae-cyber": ["cbuae", "sia-uae"],
  "audit:nca-ecc-2": ["nca-saudi"],
  "audit:wasa-audit": ["owasp-wstg", "owasp-top-10"],
  "audit:nciipc-cii-audit": ["nciipc", "cert-in", "iec-62443"],
  // ── Training / courses (cite the exam body + the standards the course content works to) ──
  "course:ceh": ["ec-council-ceh", "ec-council", "owasp-top-10", "mitre-attack"],
  "course:ceh-practical": ["ec-council", "owasp-top-10"],
  "course:chfi": ["ec-council", "nist-800-61"],
  "course:ctia": ["ec-council", "mitre-attack"],
  "course:csa": ["ec-council", "mitre-attack", "nist-csf"],
  "course:cpent": ["ec-council", "nist-800-115", "mitre-attack"],
  "course:sec-100-cybercore": ["offsec", "nist-csf"],
  "course:oscp": ["offsec", "nist-800-115", "owasp-top-10"],
  "course:osep": ["offsec", "mitre-attack"],
  "course:oswe": ["offsec", "owasp-top-10", "owasp-asvs"],
  "course:oswa": ["offsec", "owasp-wstg", "owasp-top-10"],
  "course:oswp": ["offsec", "nist-800-115"],
  "course:osda": ["offsec", "mitre-attack", "nist-csf"],
  "course:osed": ["offsec", "mitre-cwe"],
  "course:osmr": ["offsec"],
  "course:osai": ["offsec", "owasp-llm", "mitre-atlas"],
  "course:cysa-plus": ["comptia", "mitre-attack", "nist-csf"],
  "course:linux-plus": ["comptia"],
  "course:server-plus": ["comptia"],
  "course:soc-analyst": ["mitre-attack", "nist-csf", "cisa-kev"],
  "course:web-application-security": ["owasp-top-10", "owasp-wstg", "owasp-asvs"],
  "course:corporate-training": ["nist-csf", "owasp-top-10"],
  // ── Blog (money-query posts co-cite the primary sources they discuss) ──
  "blog:abdm-m1-wasa-audit-guide-2026": ["abdm", "nha", "abdm-sandbox", "cert-in-empanel", "owasp-top-10", "owasp-asvs"],
  // Deliberately only the two CERT-In refs: the sources are the empanelment
  // page and the PDFs it links. Those PDFs are NOT linked here — cert-in.org.in
  // serves an HTML stub with HTTP 200 for /PDF/* unless the request carries a
  // Referer from the empanelment page, so a deep link from macksofy.com would
  // land readers on a broken document.
  "blog:cert-in-empanelment-process-2026": ["cert-in-empanel", "cert-in"],
  "blog:ot-ics-security-playbook-india-2026": ["cea", "iec-62443", "nist-800-82", "mitre-ics", "nciipc", "cert-in-directions"],
  "blog:vapt-cost-india-2026": ["ibm-breach-2025", "cert-in-empanel", "owasp-wstg", "nist-800-115", "cvss", "sebi"],
  "blog:managed-soc-pricing-india-2026": ["ibm-breach-2025", "cert-in-directions", "mitre-attack"],
  "blog:telecom-cyber-security-rules-2024-india-compliance": ["dot", "cert-in"],
  "blog:mobile-application-security-testing-guide-india-2026": ["owasp-masvs", "owasp-api", "rbi", "cert-in", "pci-dss"],
  "blog:secure-source-code-review-services-india-2026": ["owasp-code-review", "owasp-asvs", "mitre-cwe", "owasp-top-10", "pci-dss"],
  "blog:osai-vs-learntoexploit-model-attack-red-teaming-2026": ["offsec", "owasp-llm", "mitre-atlas"],
  "blog:penetration-testing-vapt-guide-india-2026": ["nist-800-115", "owasp-top-10", "cvss", "cert-in"],
  "blog:cert-in-empanelled-audit-guide-2026": ["cert-in", "cvss", "owasp-top-10"],
  "blog:cyber-security-companies-in-mumbai-india-2026": ["cert-in", "iso-27001"],
  "blog:ceh-v13-ai-training-india-2026": ["ec-council", "owasp-top-10"],
  // Standalone landing pages.
  "page:ceh-v13-training": ["ec-council", "mitre-attack", "owasp-top-10"],
  "blog:oscp-training-in-mumbai-2026": ["offsec", "nist-800-115"],
  "blog:soc-analyst-training-india-2026": ["mitre-attack", "nist-csf", "ec-council"],
  "blog:offsec-learn-one-india-pricing-roi-2026": ["offsec"],
  "blog:red-team-certifications-india-2026": ["offsec", "mitre-attack"],
  "blog:top-10-penetration-testing-tools-2026": ["owasp-wstg", "nist-800-115", "mitre-attack"],
  "blog:osda-exam-tips-2026": ["offsec-soc-200", "mitre-attack", "nist-csf"],
  "blog:burp-suite-for-beginners-2026": ["portswigger-web-security", "owasp-wstg", "owasp-top-10"],
  "blog:ecih-vs-gcih-incident-handler-certification-2026": ["ec-council-ecih", "giac-gcih", "nist-800-61"],
  "blog:dfir-services-how-to-choose-india-2026": ["nist-800-61", "cert-in-directions", "mitre-attack"],
  "blog:top-vapt-companies-india-2026": ["cert-in-empanel", "nist-800-115", "owasp-wstg", "cvss"],
  "blog:top-cert-in-empanelled-audit-providers-india-2026": ["cert-in-empanel", "cert-in", "nist-800-115", "cvss"],
  "blog:top-managed-soc-providers-india-2026": ["nist-csf", "mitre-attack", "cisa-kev"],
  "blog:top-red-teaming-companies-india-2026": ["mitre-attack", "nist-800-115", "cisa-kev"],
  "blog:top-ai-security-assessment-companies-india-2026": ["owasp-llm", "mitre-attack", "nist-csf", "owasp-api"],
  "blog:rag-tenant-isolation-security-testing": ["owasp-llm", "owasp-api"],
  "blog:prompt-injection-test-evidence-for-ai-apps": ["owasp-llm", "mitre-atlas"],
  "blog:multimodal-ai-image-audio-security-testing": ["owasp-llm", "nist-ai-rmf"],
  "blog:llm-api-abuse-cost-and-quota-testing": ["owasp-llm", "owasp-api"],
  "blog:ai-model-supply-chain-security-review": ["owasp-llm", "nist-ai-rmf"],
  "blog:ai-assistant-data-privacy-boundaries": ["nist-ai-rmf", "owasp-llm"],
  "blog:ai-security-regression-testing-release-gates": ["nist-ai-rmf", "owasp-llm"],
  "blog:llm-output-validation-downstream-actions": ["owasp-llm", "owasp-asvs"],
  "blog:ai-infrastructure-exposure-review": ["nist-csf", "owasp-llm"],
  "blog:llm-answer-grounding-hallucination-evaluation": ["nist-ai-rmf", "owasp-llm"],
  "blog:ai-fairness-bias-testing-practical-scope": ["nist-ai-rmf", "iso-42001"],
  "blog:ai-chatbot-reliability-latency-fallback-testing": ["nist-ai-rmf", "owasp-llm"],
  "blog:malware-triage-evidence-preservation-playbook": ["nist-800-61", "mitre-attack"],
  "blog:internal-network-pentest-segmentation-test-plan": ["nist-800-115", "nist-800-207"],
  "blog:enterprise-wifi-security-assessment-scope": ["nist-800-115", "cis-controls"],
  "blog:cert-in-ai-security-auditing-guidelines-2026": ["cert-in-ai-audit", "iso-42001", "nist-ai-rmf", "mitre-atlas", "owasp-llm"],
  "blog:windows-ad-attack-cheatsheet-2026": ["microsoft-ad-security", "mitre-attack", "nist-800-115"],
  "blog:dpdp-vs-gdpr-2026": ["meity-dpdp", "gdpr", "iso-27701"],
  "blog:dpdp-cross-border-transfer-2026": ["meity-dpdp", "rbi", "gdpr"],
};

/** Authoritative references for a money page. Returns [] when unmapped. */
export function referencesFor(key: string): Reference[] {
  return (PAGE_REFS[key] ?? []).map((k) => REFS[k]).filter(Boolean);
}
