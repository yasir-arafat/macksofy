/**
 * Editorial map of which posts, audits and services each resource and case
 * study belongs with. Read in both directions: a blog post or audit page lists
 * the resources and case studies that name it, and those pages link back.
 *
 * Why it exists: these pages were linked only from their index and two or three
 * service pages, and Google dropped several of them from its index (GSC,
 * December 2026). Add an entry only when the reader of one page would plausibly
 * want the other. Unknown slugs fail the build (see lib/crossLinks.ts).
 *
 * Service relations for resources live on Resource.relatedServiceSlugs.
 */
export interface CrossLink {
  posts: string[];
  audits?: string[];
  /** Case studies only: services beyond its primary `serviceSlug`. */
  services?: string[];
  /** Case studies only: resources that cover the same problem. */
  resources?: string[];
}

export const RESOURCE_LINKS: Record<string, CrossLink> = {
  "sebi-cscrf-playbook-2026": {
    posts: ["sebi-cscrf-compliance-readiness-2026", "rbi-csf-vs-sebi-cscrf-2026", "cloud-misconfigurations-rbi-sebi-audit-2026"],
    audits: ["sebi-cscrf", "sebi-sar", "sebi-mii"],
  },
  "ot-it-segmentation-india-manufacturers": {
    posts: ["ot-ics-security-playbook-india-2026", "internal-network-pentest-segmentation-test-plan"],
    audits: ["nciipc-cii-audit"],
  },
  "mobile-app-security-bfsi-india": {
    posts: ["mobile-application-security-testing-guide-india-2026"],
    audits: ["rbi-digital-lending"],
  },
  "india-ransomware-landscape-2026": {
    posts: ["ransomware-readiness-bfsi-india-2026", "dfir-services-how-to-choose-india-2026"],
  },
  "cert-in-incident-reporting-checklist": {
    posts: ["dfir-services-how-to-choose-india-2026", "telecom-cyber-security-rules-2024-india-compliance", "cert-in-cyber-security-audit-policy-guidelines-2025"],
    audits: ["cert-in-empanelled-audit", "compliance-audit"],
  },
  "rbi-csf-gap-check-2026": {
    posts: ["rbi-csf-vs-sebi-cscrf-2026", "rbi-it-governance-readiness-checklist-2026", "zero-trust-indian-banks-rbi-itgf-2026"],
    audits: ["rbi-csf", "rbi-it-governance", "rbi-it-outsourcing"],
  },
  "bola-prevention-checklist": {
    posts: ["burp-suite-for-beginners-2026", "secure-source-code-review-services-india-2026", "llm-output-validation-downstream-actions", "wasa-audit-checklist-owasp-asvs-2026"],
    audits: ["wasa-audit"],
  },
  "jwt-pitfalls-cheat-sheet": {
    posts: ["burp-suite-for-beginners-2026", "secure-source-code-review-services-india-2026", "oswe-vs-oscp", "wasa-audit-checklist-owasp-asvs-2026"],
    audits: ["wasa-audit"],
  },
  "psexec-detection-cheat-sheet": {
    posts: ["windows-ad-attack-cheatsheet-2026", "osda-exam-tips-2026", "soc-analyst-training-india-2026"],
  },
  "m365-hardening-checklist-india": {
    posts: ["zero-trust-indian-banks-rbi-itgf-2026", "multi-cloud-security-bfsi-india-2026"],
  },
  "yara-rule-writing-cheat-sheet": {
    posts: ["malware-triage-evidence-preservation-playbook", "ecih-vs-gcih-incident-handler-certification-2026"],
  },
  "ioc-extraction-methodology": {
    posts: ["malware-triage-evidence-preservation-playbook", "soc-analyst-training-india-2026"],
  },
  "malware-sandbox-detonation-guide-india": {
    posts: ["malware-triage-evidence-preservation-playbook"],
  },
  "ransomware-ir-runbook-india": {
    posts: ["ransomware-readiness-bfsi-india-2026", "ad-compromise-ir-playbook-indian-bfsi-2026"],
  },
  "bec-incident-response-runbook": {
    posts: ["dfir-services-how-to-choose-india-2026", "ecih-vs-gcih-incident-handler-certification-2026"],
  },
  "active-directory-compromise-runbook": {
    posts: ["ad-compromise-ir-playbook-indian-bfsi-2026", "active-directory-pentest-guide-india-2026", "windows-ad-attack-cheatsheet-2026"],
  },
  "cert-in-12-hour-patch-mandate": {
    posts: ["cert-in-12-hour-patch-mandate-ai-exploitation-2026", "cert-in-cyber-security-audit-policy-guidelines-2025"],
    audits: ["cert-in-empanelled-audit"],
  },
  "cloud-security-india-2026": {
    posts: ["cspm-vs-cnapp-india-2026", "cloud-misconfigurations-rbi-sebi-audit-2026", "multi-cloud-security-bfsi-india-2026"],
    audits: ["iso-27017", "iso-27018"],
  },
};

export const CASE_STUDY_LINKS: Record<string, CrossLink> = {
  "listed-fintech-bola-jwt-pentest": {
    posts: ["penetration-testing-vapt-guide-india-2026", "burp-suite-for-beginners-2026", "sebi-cscrf-compliance-readiness-2026"],
    audits: ["sebi-cscrf", "regulatory-vapt", "wasa-audit"],
    services: ["web-application-security", "api-security"],
    resources: ["bola-prevention-checklist", "jwt-pitfalls-cheat-sheet", "sebi-cscrf-playbook-2026"],
  },
  "gcc-telecom-mobile-app-takeover": {
    posts: ["mobile-application-security-testing-guide-india-2026", "uae-cybersecurity-compliance-pdpl-nesa-2026", "telecom-cyber-security-rules-2024-india-compliance"],
    audits: ["nesa-uae-ias"],
    services: ["mobile-application-security", "api-security", "vapt"],
    resources: ["bola-prevention-checklist", "jwt-pitfalls-cheat-sheet"],
  },
  "listed-bank-red-team-edr-bypass": {
    posts: ["red-team-vs-penetration-testing-2026", "vapt-vs-red-team-2026", "top-red-teaming-companies-india-2026"],
    services: ["purple-teaming"],
    resources: ["psexec-detection-cheat-sheet", "active-directory-compromise-runbook"],
  },
  "maharashtra-manufacturer-lockbit-dfir": {
    posts: ["ot-ics-security-playbook-india-2026", "ransomware-readiness-bfsi-india-2026", "dfir-services-how-to-choose-india-2026"],
    audits: ["nciipc-cii-audit"],
    services: ["iot-ot-security"],
    resources: ["ot-it-segmentation-india-manufacturers", "ransomware-ir-runbook-india", "india-ransomware-landscape-2026"],
  },
  "bangalore-saas-aws-iam-cloud-audit": {
    posts: ["cspm-vs-cnapp-india-2026", "cloud-misconfigurations-rbi-sebi-audit-2026", "ai-infrastructure-exposure-review"],
    audits: ["soc-2", "iso-27017"],
    resources: ["cloud-security-india-2026"],
  },
  "bfsi-mnc-bkc-internal-ad-pentest": {
    posts: ["active-directory-pentest-guide-india-2026", "windows-ad-attack-cheatsheet-2026", "internal-network-pentest-segmentation-test-plan"],
    audits: ["regulatory-vapt"],
    services: ["penetration-testing", "network-pentesting"],
    resources: ["active-directory-compromise-runbook", "psexec-detection-cheat-sheet"],
  },
  "listed-bank-iam-zero-trust-mumbai": {
    posts: ["zero-trust-indian-banks-rbi-itgf-2026", "rbi-it-governance-readiness-checklist-2026"],
    audits: ["rbi-it-governance", "rbi-csf"],
    resources: ["rbi-csf-gap-check-2026", "m365-hardening-checklist-india"],
  },
  "pharma-ransomware-dfir-india-2026": {
    posts: ["dfir-services-how-to-choose-india-2026", "ransomware-readiness-bfsi-india-2026", "malware-triage-evidence-preservation-playbook"],
    resources: ["cert-in-incident-reporting-checklist", "ransomware-ir-runbook-india"],
  },
};
