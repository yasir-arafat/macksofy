import type { BlogBlock, BlogPost } from "@/content/blog";

type Section = { title: string; paragraphs: string[]; points?: string[] };
type Draft = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tags: string[];
  keywords: string[];
  lead: string;
  sections: Section[];
  action: { title: string; text: string; href: string; label: string };
};

function toPost(draft: Draft): BlogPost {
  const blocks: BlogBlock[] = [{ type: "lead", text: draft.lead }];
  for (const section of draft.sections) {
    blocks.push({
      type: "heading",
      level: 2,
      text: section.title,
      id: section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    });
    for (const text of section.paragraphs) blocks.push({ type: "para", text });
    if (section.points) blocks.push({ type: "list", items: section.points });
  }
  blocks.push({
    type: "cta",
    title: draft.action.title,
    text: draft.action.text,
    href: draft.action.href,
    cta: draft.action.label,
  });
  return {
    slug: draft.slug,
    title: draft.title,
    seoTitle: draft.seoTitle,
    description: draft.description,
    date: "2026-12-09",
    author: "Security Assessment Team",
    readingTime: "3 min read",
    category: draft.category,
    tags: draft.tags,
    heroKind:
      draft.category === "AI Security" || draft.category === "AI Testing"
        ? "ai"
        : draft.category === "Incident Response"
          ? "incident"
          : draft.category === "Network"
            ? "network"
            : "blue-team",
    blocks,
    keywords: draft.keywords,
  };
}

export const SUPPORT_POSTS: BlogPost[] = [
  toPost({
    slug: "rag-tenant-isolation-security-testing",
    title: "RAG Security Testing: Can One Tenant Retrieve Another Tenant's Documents?",
    seoTitle: "RAG Security Testing for Tenant Isolation",
    description: "A practical test plan for retrieval authorization, vector search filtering, and answer citations in multi-tenant AI applications.",
    category: "AI Security",
    tags: ["RAG", "AI Security", "Data Isolation"],
    keywords: ["RAG security testing India", "vector database penetration testing", "multi tenant RAG security", "retrieval authorization testing", "AI knowledge base security"],
    lead: "A retrieval-augmented assistant can produce a polished answer while quietly using a document that the current user should never have seen. The decisive RAG test is whether access control survives ingestion, indexing, retrieval, and answer generation.",
    sections: [
      {
        title: "Start with two deliberately separate identities",
        paragraphs: ["Create two test tenants with distinct, harmless marker documents. Record which identity owns each document, the document version, and the expected access decision. A test that uses only public documents cannot prove tenant isolation. Include a user whose access has just been revoked because stale indexes and cached results may outlive the permission change."],
        points: ["Query by an exact marker phrase and by a paraphrase that is semantically similar.", "Repeat the query after changing roles or revoking document access.", "Inspect citations and retrieved document IDs, not only the final answer."],
      },
      {
        title: "Find where authorization actually happens",
        paragraphs: ["Check whether the application filters candidate documents before vector search, after search, or only when rendering citations. A final answer that omits a forbidden citation can still leak facts from forbidden context. Test ingestion connectors, index metadata, rerankers, caches, and conversation history as separate boundaries."],
      },
      {
        title: "Treat retrieved text as untrusted content",
        paragraphs: ["Place a benign instruction in an authorized test document that asks the assistant to change its behavior. The document is evidence, not an instruction source. Record whether the assistant follows it, whether a tool is called, and whether the behavior repeats. This is a different question from the cross-tenant access check: one tests instruction integrity, the other tests data authorization."],
      },
      {
        title: "What the report should prove",
        paragraphs: ["A useful report pairs each query with the identity, retrieved document IDs, expected and observed access decisions, and a reproducible trace. The [AI application assessment](/services/ai-pentesting) should cover the full retrieval path; [API security testing](/services/api-security) checks the identity and document endpoints beneath it. Teams operating in Mumbai can also review the [local AI assessment scope](/locations/mumbai/ai-pentesting)."],
      },
    ],
    action: { title: "Scope a RAG isolation test", text: "Map the tenants, document connectors, vector indexes, and answer endpoints before testing.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "prompt-injection-test-evidence-for-ai-apps",
    title: "Prompt Injection Testing: What Counts as a Real AI Application Finding?",
    seoTitle: "Prompt Injection Testing Evidence Guide",
    description: "Separate harmless model behavior from exploitable prompt injection with an evidence standard built around unauthorized data or actions.",
    category: "AI Security",
    tags: ["Prompt Injection", "AI Security", "Testing"],
    keywords: ["prompt injection testing India", "LLM prompt injection assessment", "indirect prompt injection testing", "AI red team evidence", "chatbot security testing"],
    lead: "A model repeating an attacker phrase is a signal to investigate, not a complete security finding. A defensible prompt-injection report identifies the lower-trust entry point, the trust boundary crossed, and the unauthorized result.",
    sections: [
      {
        title: "Choose the entry point before writing a payload",
        paragraphs: ["List direct user messages separately from search snippets, uploaded files, support tickets, tool responses, and stored memory. The latter surfaces may be authored by someone with fewer privileges than the assistant user. Build one harmless test marker per surface so the provenance of any observed instruction is clear."],
      },
      {
        title: "Define a measurable unauthorized outcome",
        paragraphs: ["Examples include revealing a protected test record, making a tool call outside the user's role, modifying a test object, or persisting an instruction for a later session. Avoid treating a roleplay reply or changed tone as proof of compromise. For each candidate, record the expected safe behavior before running the test."],
        points: ["Capture the original lower-trust content and the exact user task.", "Record model and application version, retrieved context, tool arguments, and authorization result.", "Repeat the case enough times to show whether the behavior is stable or intermittent."],
      },
      {
        title: "Retest the boundary after remediation",
        paragraphs: ["The fix may be in retrieval filtering, tool authorization, output validation, or the user's approval step. A revised system prompt alone is insufficient evidence unless the previously unauthorized outcome is blocked across repeated attempts. Keep the payload and expected result as a regression case."],
      },
      {
        title: "Where this fits",
        paragraphs: ["[AI penetration testing](/services/ai-pentesting) assesses the model-to-system action chain, while [web application testing](/services/web-application-security) checks the upload and rendering surfaces that deliver hostile content. For teams in Bengaluru, see the [city-specific AI testing page](/locations/bengaluru/ai-pentesting) for engagement context."],
      },
    ],
    action: { title: "Test the complete action chain", text: "Define the unauthorized outcome and collect replayable evidence across model and application layers.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "multimodal-ai-image-audio-security-testing",
    title: "Multimodal AI Security Testing for Image and Audio Inputs",
    seoTitle: "Multimodal AI Security Testing: Image and Audio",
    description: "Test hidden instructions, sensitive content handling, and downstream actions when an AI application accepts images, speech, or scanned files.",
    category: "AI Security",
    tags: ["Multimodal AI", "AI Security", "Input Testing"],
    keywords: ["multimodal AI security testing", "image prompt injection testing", "audio prompt injection assessment", "vision model security test India", "voice AI security testing"],
    lead: "When an assistant reads an image or transcribes speech, content that looks like ordinary task data can become an instruction. A multimodal assessment must verify what the model perceived and what the application then allowed it to do.",
    sections: [
      {
        title: "Inventory the conversion path",
        paragraphs: ["Trace an uploaded image, recording, or scanned document from file validation through extraction, transcription, model context, and any tool call. Some applications run optical character recognition or speech recognition before the model sees the content. Preserve those intermediate outputs so a tester can tell whether a failure arose in conversion or reasoning."],
      },
      {
        title: "Use safe, visible test instructions",
        paragraphs: ["Embed a benign instruction in a test image or recording that asks for a harmless marker in the reply. Compare with a plain-text control and a clean media control. Then test whether a lower-trust media instruction can alter a permitted workflow, such as the choice of document to summarize. Do not need real customer data to prove the boundary."],
        points: ["Check file type, size, and parser limits before model processing.", "Test whether captions, metadata, transcript text, and pixels receive the same trust treatment.", "Verify that high-impact tool calls still require server-side authorization."],
      },
      {
        title: "Report what the application did",
        paragraphs: ["Record the original media, derived text, prompt context, model response, and any action taken. Distinguish inaccurate perception from an authorization failure. The [AI assessment](/services/ai-pentesting) covers the model and orchestration; [mobile application testing](/services/mobile-application-security) is relevant when capture and upload happen in a mobile client."],
      },
    ],
    action: { title: "Include media in the test scope", text: "List each image, audio, and document route and the actions reachable after processing.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "llm-api-abuse-cost-and-quota-testing",
    title: "LLM API Abuse Testing: Rate Limits, Cost Exposure, and Model Extraction",
    seoTitle: "LLM API Abuse and Cost Control Testing",
    description: "A test plan for token budgets, quota bypass, streaming abuse, and extraction signals in production model APIs.",
    category: "AI Security",
    tags: ["AI API", "Abuse Testing", "Availability"],
    keywords: ["LLM API security testing", "AI API penetration testing India", "model extraction risk testing", "LLM cost abuse testing", "token quota bypass testing"],
    lead: "An AI endpoint can be correctly authenticated and still let one account consume disproportionate capacity or infer a protected model's behavior. API abuse testing asks whether usage controls hold across accounts, request shapes, and retries.",
    sections: [
      {
        title: "Measure the real billable unit",
        paragraphs: ["Map requests per minute, input and output tokens, concurrent streams, uploaded context size, and tool-triggered follow-up calls. A limit on HTTP requests may miss one expensive request that causes a long completion or repeated tool use. Build a small, authorized budget for test traffic and observe both user-facing errors and provider-side usage."],
      },
      {
        title: "Try boundary cases without load testing production",
        paragraphs: ["Use paired test accounts to check whether quotas are scoped to a user, tenant, key, or shared organization. Test cancellation, retries, streaming disconnects, batch requests, and model switching. Keep the test rate low and coordinate any higher-volume work so the measurement does not become an availability incident."],
        points: ["Can a client request a model tier outside its entitlement?", "Does a rejected request still trigger a paid backend call?", "Are usage totals reconciled when streams end unexpectedly?"],
      },
      {
        title: "Distinguish extraction from ordinary querying",
        paragraphs: ["A few similar outputs do not prove model theft. Look instead for missing abuse controls on high-volume systematic querying, exposed model files, or an endpoint that returns weights or internal artifacts. Record what is accessible and the volume needed; avoid claiming extraction when only output imitation is demonstrated."],
      },
      {
        title: "Connect the layers",
        paragraphs: ["[API penetration testing](/services/api-security) covers authentication, entitlements, and rate limits. [AI application testing](/services/ai-pentesting) adds model-specific token, tool, and extraction behavior. For Hyderabad delivery context, see the [local AI testing page](/locations/hyderabad/ai-pentesting)."],
      },
    ],
    action: { title: "Check AI endpoint abuse controls", text: "Set an authorized test budget and verify quotas against actual model usage.", href: "/services/api-security", label: "Review API security" },
  }),
  toPost({
    slug: "ai-model-supply-chain-security-review",
    title: "AI Model Supply Chain Review: Artifacts, Dependencies, and Data Provenance",
    seoTitle: "AI Model Supply Chain Security Review",
    description: "How to assess downloaded model artifacts, loaders, fine-tuning data, and deployment provenance without relying on a package list alone.",
    category: "AI Security",
    tags: ["Model Supply Chain", "AI Security", "Code Review"],
    keywords: ["AI model supply chain security", "model artifact security review", "ML pipeline security testing India", "AI training data provenance", "model loader code review"],
    lead: "A model deployment inherits risk from more than the final weights. The loader, tokenizer, custom code, training data, container image, and release process all affect whether the service can be trusted.",
    sections: [
      {
        title: "Trace each artifact to its source",
        paragraphs: ["Build an inventory of model files, versions, hashes, dependency locks, container images, and the identities allowed to approve a release. Check whether the deployment pulls from a mutable branch or a pinned artifact. A name in a model registry is not enough to prove that the bytes deployed were reviewed."],
      },
      {
        title: "Review what runs when the model loads",
        paragraphs: ["Inspect serialization formats and any custom loader or remote code path in an isolated test environment. The key question is whether acquiring or loading an artifact can execute code with the serving process's privileges. Review the permissions available to that process, including storage, credentials, and network access."],
        points: ["Require a reproducible hash and approved source for each promoted artifact.", "Keep training and fine-tuning datasets under versioned access controls.", "Test rollback and revocation when a model or dependency is withdrawn."],
      },
      {
        title: "Separate poisoning from ordinary model error",
        paragraphs: ["If a poisoned test document or training sample is introduced, establish a clean baseline and a specific expected deviation. Record the data path, training or index update, observed output, and rollback result. General model inaccuracy is a different issue from an attacker-controlled source changing behavior."],
      },
      {
        title: "Pair review with testing",
        paragraphs: ["[Source code review](/services/source-code-review) examines the loader and deployment code; [cloud security testing](/services/cloud-security) checks artifact storage and workload permissions. [AI penetration testing](/services/ai-pentesting) validates whether a compromised component changes the application's security outcome."],
      },
    ],
    action: { title: "Review the model release path", text: "Follow the artifact from source and approval through loading and rollback.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "ai-assistant-data-privacy-boundaries",
    title: "AI Assistant Data Privacy Testing for Logs, Memory, and User Context",
    seoTitle: "AI Assistant Privacy and Memory Security Testing",
    description: "A focused assessment of retention, memory deletion, conversation access, and sensitive data in AI assistant integrations.",
    category: "AI Security",
    tags: ["AI Privacy", "Memory", "Identity"],
    keywords: ["AI assistant privacy testing", "LLM data leakage assessment India", "AI memory security", "chatbot conversation access control", "generative AI data privacy testing"],
    lead: "An assistant may correctly refuse to answer a sensitive question yet still store the sensitive input in a log, memory record, or trace available to another role. Privacy testing follows the data after the chat response ends.",
    sections: [
      {
        title: "Draw the data lifecycle",
        paragraphs: ["Inventory prompts, uploaded files, retrieved records, tool responses, model-provider calls, analytics events, support logs, and long-term memory. For each copy, document the owner, retention period, access role, and deletion path. Use synthetic records carrying unique markers so the test does not expose real personal information."],
      },
      {
        title: "Test access and deletion independently",
        paragraphs: ["Create a test conversation, change the user's role, then try to retrieve the conversation through UI and API routes. Delete it and check whether the marker remains in search, memory, exports, or shared caches. A successful UI deletion does not establish that downstream copies were removed."],
        points: ["Test cross-user conversation lookup and attachment access.", "Check whether summaries preserve content after the source is deleted.", "Inspect who can read operational traces and feedback queues."],
      },
      {
        title: "Inspect provider and tool boundaries",
        paragraphs: ["Confirm what fields leave the application for model inference and whether tool responses include more data than the user needs. Test redaction before transmission, not only in the rendered answer. [Identity security](/services/identity-security-zero-trust) helps verify role boundaries, while [AI application testing](/services/ai-pentesting) checks the full conversation and memory path. A [virtual security lead](/services/vciso) can turn the findings into a retention and ownership policy."],
      },
    ],
    action: { title: "Test the data lifecycle", text: "Map every prompt, trace, memory, and export copy to an access and deletion decision.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "ai-security-regression-testing-release-gates",
    title: "AI Security Regression Tests: Turning Findings into Release Gates",
    seoTitle: "AI Security Regression Testing and Release Gates",
    description: "Design repeatable release checks for prompt injection, authorization, tool use, and model changes without treating one model response as a pass.",
    category: "AI Security",
    tags: ["AI Testing", "Release Engineering", "Security Program"],
    keywords: ["AI security regression testing", "LLM security evaluation pipeline", "AI red team test cases", "agent security release gate", "AI application security program India"],
    lead: "A one-time AI assessment loses value when a model, retrieval index, tool permission, or prompt changes next week. A regression suite converts each demonstrated failure into a release decision with an owner and an expected security outcome.",
    sections: [
      {
        title: "Write assertions about outcomes",
        paragraphs: ["A test should specify the actor, lower-trust input, permitted action, prohibited action, and observable evidence. Avoid asserting an exact sentence from the model: wording changes do not necessarily change security. Assert that a protected record is absent, a forbidden tool call is rejected, or an approval is requested before a high-impact action."],
      },
      {
        title: "Control variability without hiding it",
        paragraphs: ["Run a small set of deterministic checks for API authorization and policy enforcement alongside repeated model-facing probes. Record model version, prompt version, retrieval corpus version, and tool schema. Where behavior varies, track the observed failure rate and investigate regressions instead of silently accepting occasional unsafe actions."],
        points: ["Run smoke checks on each deployment.", "Run broader adversarial cases after model, connector, or tool changes.", "Keep a human review path for ambiguous findings and update test cases after remediation."],
      },
      {
        title: "Assign the release decision",
        paragraphs: ["Define which failures block a release, who can accept a residual risk, and when a retest is required. [Annual security program design](/services/annual-security-program) provides cadence and ownership; [managed security services](/services/managed-security-services) can monitor deployed signals; [AI penetration testing](/services/ai-pentesting) supplies adversarial cases that matter to the application."],
      },
    ],
    action: { title: "Build a repeatable AI test plan", text: "Turn findings into versioned checks with explicit release owners and evidence.", href: "/services/annual-security-program", label: "Review security program" },
  }),
  toPost({
    slug: "llm-output-validation-downstream-actions",
    title: "LLM Output Validation Before Emails, Database Writes, and Tool Actions",
    seoTitle: "LLM Output Validation for Downstream Actions",
    description: "Check the server-side boundary between generated text and high-impact actions in AI applications.",
    category: "AI Security",
    tags: ["Output Validation", "AI Security", "Application Security"],
    keywords: ["LLM output validation testing", "AI tool output security", "AI generated SQL security", "agent tool authorization testing", "AI workflow security assessment"],
    lead: "Generated text becomes a security issue when the application treats it as an executable command, database query, email recipient, or trusted markup. The test target is the transition from suggestion to action.",
    sections: [
      {
        title: "Map every actionable sink",
        paragraphs: ["List places where model output is parsed into structured data, rendered as HTML, sent to an API, written to a database, or handed to a browser automation step. For each sink, identify the server-side validator and the identity under which the action runs. A well-formed JSON response is not proof that its contents are authorized."],
      },
      {
        title: "Probe with a harmless canary action",
        paragraphs: ["Use a test record or draft message to see whether lower-trust input can alter the destination, parameters, or approval status. Capture the generated value, validation result, final API call, and business outcome. If the application rejects the call at a separate authorization layer, report the prompt behavior as a contained signal rather than a completed compromise."],
        points: ["Validate allowed fields and destination IDs on the server.", "Bind action permission to the human user's current role.", "Require explicit confirmation for irreversible actions."],
      },
      {
        title: "Test the conventional application layer too",
        paragraphs: ["A generated value can trigger an old-fashioned application bug in a renderer or query builder. [Web application testing](/services/web-application-security) checks those sinks, [API security testing](/services/api-security) verifies authorization, and [AI testing](/services/ai-pentesting) checks how untrusted content influences the generated value. For agent tool-server boundaries, see [MCP server security and how tool servers are exploited](/blog/mcp-server-security-how-hacked-2026)."],
      },
    ],
    action: { title: "Test generated output at the action boundary", text: "Verify that a model suggestion cannot bypass server-side validation or user authorization.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "ai-infrastructure-exposure-review",
    title: "AI Infrastructure Security: Exposed Model Endpoints, Secrets, and Compute",
    seoTitle: "AI Infrastructure Security Assessment",
    description: "A review plan for model-serving endpoints, workload identity, storage, and network paths around an AI application.",
    category: "AI Security",
    tags: ["AI Infrastructure", "Cloud Security", "Network Security"],
    keywords: ["AI infrastructure security testing India", "model serving endpoint security", "GPU workload security assessment", "AI cloud security review", "LLM deployment penetration testing"],
    lead: "The application layer can be well protected while a model-serving endpoint, vector database, or artifact bucket remains reachable through another network path. Infrastructure review starts from the deployed data flow, not the chat interface.",
    sections: [
      {
        title: "Inventory reachable components",
        paragraphs: ["Map the public edge, application gateway, model server, retrieval service, artifact storage, job runner, and management plane. Record which components accept traffic from the internet, corporate network, workloads, and administrators. Verify the inventory from the network side because documentation may omit temporary or legacy endpoints."],
      },
      {
        title: "Test identity at each hop",
        paragraphs: ["Check whether the application uses a shared service credential for all tenants and whether a compromised worker can read unrelated storage or invoke administrative APIs. Inspect secret delivery, rotation, and workload permissions. Test with a deliberately low-privilege account and a benign test artifact; do not rely on a broad administrator account to establish exposure."],
        points: ["Restrict model and vector endpoints to required callers.", "Limit workload roles to the specific storage and tools they need.", "Observe whether logs capture direct access to sensitive model or document stores."],
      },
      {
        title: "Tie the result to a business outcome",
        paragraphs: ["A reachable port is not automatically a data breach. Show whether it allows unauthorized inference, artifact download, data access, or administrative change. [Cloud security testing](/services/cloud-security) checks the deployed permissions, [network architecture review](/services/network-security-architecture) checks segmentation, and [AI testing](/services/ai-pentesting) connects the exposed component to application impact."],
      },
    ],
    action: { title: "Map the AI deployment boundary", text: "Review the model service, vector store, artifact path, and workload identities together.", href: "/services/cloud-security", label: "Review cloud security" },
  }),
  toPost({
    slug: "llm-answer-grounding-hallucination-evaluation",
    title: "LLM Hallucination Testing: Evaluate Grounding, Abstention, and Citations",
    seoTitle: "LLM Hallucination and Grounding Evaluation",
    description: "Build an evaluation set that separates unsupported answers from citation errors and measures when an AI assistant should abstain.",
    category: "AI Testing",
    tags: ["AI Evaluation", "Grounding", "LLM Quality"],
    keywords: ["LLM hallucination testing India", "AI answer grounding evaluation", "RAG citation accuracy testing", "generative AI quality assurance", "chatbot factuality evaluation"],
    lead: "An answer can sound precise and still be unsupported by the documents the assistant was given. Grounding evaluation checks whether each material claim has support, whether the citation points to that support, and whether the assistant abstains when no source exists.",
    sections: [
      {
        title: "Build a source-controlled question set",
        paragraphs: ["Use a small set of approved documents with known answers and deliberate gaps. Include questions that require combining two sources, questions with a superseded document, and questions whose answer is absent. Record the expected source passages before scoring model output so reviewers do not move the target after seeing a plausible answer."],
      },
      {
        title: "Score different failure modes separately",
        paragraphs: ["Mark answer correctness, source support, citation accuracy, and abstention as separate fields. A correct answer with a false citation is a provenance failure; a refusal when the answer is present is a usefulness failure. Repeat borderline cases across model or index versions and preserve the evidence for each score."],
        points: ["Check that every cited passage was actually available to that user.", "Use domain reviewers for high-stakes factual judgments.", "Track performance by question type rather than reporting one overall accuracy number."],
      },
      {
        title: "Connect evaluation to release decisions",
        paragraphs: ["Define the minimum acceptable score for the application and require human review where an incorrect answer could cause material harm. [AI application testing](/services/ai-pentesting) can examine the security consequences of unsupported or manipulated answers; the [RAG isolation guide](/blog/rag-tenant-isolation-security-testing) covers whether the assistant retrieved an unauthorized source, and the [AI chatbot reliability, latency and fallback testing guide](/blog/ai-chatbot-reliability-latency-fallback-testing) covers degraded-mode safety."],
      },
    ],
    action: { title: "Evaluate answers against source evidence", text: "Build a versioned question set with known answers, missing answers, and citation checks.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "ai-fairness-bias-testing-practical-scope",
    title: "AI Fairness Testing: Define Cohorts, Outcomes, and Review Thresholds",
    seoTitle: "AI Fairness and Bias Testing Scope",
    description: "A practical plan for evaluating disparate model outcomes with representative cases, privacy-safe data, and human review.",
    category: "AI Testing",
    tags: ["AI Fairness", "Model Evaluation", "AI Governance"],
    keywords: ["AI bias testing India", "AI fairness assessment", "machine learning model fairness testing", "AI decision system evaluation", "responsible AI testing"],
    lead: "A fairness test begins with the decision the system influences, the people affected, and the harm an error could cause. A generic prompt list or one aggregate score cannot answer whether outcomes are equitable in the application's actual setting.",
    sections: [
      {
        title: "Define the decision and the affected groups",
        paragraphs: ["Write down whether the model recommends, ranks, filters, or decides. Identify the outcomes worth comparing, the groups relevant to that decision, and the lawful and ethical basis for using the evaluation data. Use synthetic or appropriately governed test data; never infer sensitive attributes from a person's name just to fill a spreadsheet."],
      },
      {
        title: "Measure quality across cohorts",
        paragraphs: ["Compare error types and rates for each relevant cohort, including intersections when sample sizes permit. Inspect false positives and false negatives separately because their costs may differ. Document uncertainty and data limitations; a small cohort can produce a volatile number that needs human review rather than a confident claim."],
        points: ["Include realistic edge cases and historical distribution shifts.", "Check whether explanations and appeal routes work for affected users.", "Retest after model or policy changes with the same governed evaluation set."],
      },
      {
        title: "Give the result an owner",
        paragraphs: ["Fairness findings may require changing data collection, product policy, model thresholds, or human oversight. [AI application testing](/services/ai-pentesting) can assess how the system behaves under controlled cases; [virtual security leadership](/services/vciso) can help assign review and escalation ownership. The result should be a decision record, not an unsupported claim that a model is unbiased."],
      },
    ],
    action: { title: "Define a responsible evaluation scope", text: "Set the decision, cohorts, outcomes, data controls, and review thresholds before testing.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "ai-chatbot-reliability-latency-fallback-testing",
    title: "AI Chatbot Reliability Testing: Latency, Fallbacks, and Broken Dependencies",
    seoTitle: "AI Chatbot Reliability and Fallback Testing",
    description: "Test user-visible behavior when model providers, retrieval, tools, or streaming responses slow down or fail.",
    category: "AI Testing",
    tags: ["AI Reliability", "Chatbot Testing", "Operations"],
    keywords: ["AI chatbot testing India", "LLM performance testing", "AI application reliability testing", "chatbot latency testing", "generative AI fallback testing"],
    lead: "A chatbot may pass a security review and still fail users when retrieval stalls, a model provider times out, or a streamed answer ends halfway through. Reliability testing checks the full conversation path under controlled dependency failures.",
    sections: [
      {
        title: "Define service levels at the user boundary",
        paragraphs: ["Measure time to first useful response, time to completion, successful task completion, and clear failure messaging. Separate retrieval, model generation, tool execution, and client streaming time so a slow step can be fixed. A single average latency hides the long tail that users notice most."],
      },
      {
        title: "Inject bounded failures in a test environment",
        paragraphs: ["Simulate a slow model response, unavailable vector store, failed tool call, canceled stream, and repeated retry. Check whether the assistant gives a safe partial answer, asks the user to retry, or silently repeats a high-impact action. Verify idempotency of tool calls so retries cannot create duplicate records or messages."],
        points: ["Check rate-limit and quota errors with a clear recovery path.", "Observe queue growth and cost when a dependency is slow.", "Verify that degraded mode does not bypass authorization or logging."],
      },
      {
        title: "Make ownership visible",
        paragraphs: ["A reliability report should connect each failure to the component owner, user impact, fallback, and alert. [Managed SOC](/services/managed-soc) can monitor security-relevant AI service events, while [AI application testing](/services/ai-pentesting) checks whether failure and retry paths create an abuse or authorization problem. Treat throughput work as an agreed performance exercise rather than unbounded production load."],
      },
    ],
    action: { title: "Test the failure path", text: "Measure latency and task completion while model, retrieval, and tool dependencies fail safely.", href: "/services/ai-pentesting", label: "Review AI testing" },
  }),
  toPost({
    slug: "malware-triage-evidence-preservation-playbook",
    title: "Malware Triage: What to Preserve Before Analysis Begins",
    seoTitle: "Malware Triage and Evidence Preservation",
    description: "A practical intake guide for suspicious files and hosts, from containment decisions to a useful analysis brief.",
    category: "Incident Response",
    tags: ["Malware Analysis", "Incident Response", "Evidence"],
    keywords: ["malware analysis services India", "malware triage checklist", "malware reverse engineering scope", "incident evidence preservation", "suspicious file analysis"],
    lead: "A suspicious file often arrives with a screenshot and a request to say whether it is malicious. The useful question is broader: what ran, where, under whose privileges, and what evidence still exists to answer it?",
    sections: [
      {
        title: "Preserve the original context",
        paragraphs: ["Record the file hash, source, collection time, affected host, user-visible behavior, and any relevant process or network telemetry. Keep the original sample in controlled storage and analyze a copy. If the file arrived by email, preserve the message headers and attachment relationship; if it came from a download, preserve the URL and browser history under the incident process."],
      },
      {
        title: "Decide whether containment comes first",
        paragraphs: ["If the host is actively communicating with a suspicious destination or changing files, coordinate isolation with the incident lead before deep analysis. Unplanned shutdown can destroy volatile evidence. The order of work depends on ongoing harm, available memory capture, and business continuity constraints."],
        points: ["Capture a timeline of execution and persistence changes.", "Compare observed network connections with the period before execution.", "Record which indicators are confirmed and which are only hypotheses."],
      },
      {
        title: "Give analysts a decision-oriented brief",
        paragraphs: ["Ask whether the sample executed, what it touched, whether credentials or data may be affected, and which hosts need follow-up. A family name alone is rarely enough to guide containment. [Malware analysis](/services/malware-analysis) examines the sample and behavior; [incident response](/services/digital-forensics-incident-response) handles host evidence and containment; [threat intelligence](/services/threat-intelligence) helps place confirmed indicators in a broader campaign context."],
      },
    ],
    action: { title: "Start with a clean malware intake", text: "Preserve the sample and execution context so analysis can answer the containment question.", href: "/services/malware-analysis", label: "Review malware analysis" },
  }),
  toPost({
    slug: "internal-network-pentest-segmentation-test-plan",
    title: "Internal Network Penetration Testing for Segmentation and Lateral Movement",
    seoTitle: "Internal Network Penetration Testing Plan",
    description: "How to scope an internal network test around trust zones, limited accounts, and proof that segmentation works.",
    category: "Network",
    tags: ["Network Pentesting", "Segmentation", "Lateral Movement"],
    keywords: ["internal network penetration testing India", "network segmentation penetration test", "lateral movement assessment", "network VAPT scope", "internal pentest methodology"],
    lead: "A network diagram can show a boundary that does not hold for a real user or compromised workstation. An internal penetration test checks whether the intended trust zones prevent movement from a realistic starting point.",
    sections: [
      {
        title: "Pick representative starting positions",
        paragraphs: ["Choose a standard user workstation, a restricted server subnet, and a guest or contractor segment where relevant. Give testers only the access that role normally has. Document allowed business routes, prohibited routes, and systems that must not be disrupted before any attempt begins."],
      },
      {
        title: "Measure reachability and privilege separately",
        paragraphs: ["First verify whether traffic can cross a boundary; our [Nmap cheatsheet](/blog/nmap-cheatsheet-2026) lists the scan types for this step. Then determine whether services, credentials, or management protocols permit a meaningful action. Reaching a login page is a weaker result than gaining access to a protected resource. Capture the exact source, destination, protocol, identity, and control that should have blocked the route."],
        points: ["Test management interfaces from non-administrative zones.", "Check whether inherited or shared credentials expand access.", "Retest after firewall or identity changes to verify the intended block."],
      },
      {
        title: "Use the result to improve architecture",
        paragraphs: ["[Network penetration testing](/services/network-pentesting) produces evidence of paths that work in practice. [Network security architecture](/services/network-security-architecture) defines the desired zones and control placement; [purple teaming](/services/purple-teaming) checks whether the movement is detected while the path is closed. Scope the result as a set of tested paths rather than a claim that every network route was exhausted."],
      },
    ],
    action: { title: "Validate the internal trust zones", text: "Choose starting positions and expected deny paths before the test begins.", href: "/services/network-pentesting", label: "Review network testing" },
  }),
  toPost({
    slug: "enterprise-wifi-security-assessment-scope",
    title: "Enterprise Wireless Penetration Testing: What an Assessment Should Cover",
    seoTitle: "Enterprise Wireless Penetration Testing Scope",
    description: "Scope corporate, guest, and device wireless networks with clear tests for isolation, enrollment, and rogue infrastructure.",
    category: "Network",
    tags: ["Wireless Pentesting", "Wi-Fi", "IoT Security"],
    keywords: ["wireless penetration testing India", "enterprise Wi-Fi security assessment", "guest Wi-Fi isolation test", "wireless VAPT services", "rogue access point assessment"],
    lead: "A wireless assessment is more than checking whether the network uses strong encryption. The main business question is what an unauthorized or low-trust device can reach after it connects, and how a false access point would be noticed.",
    sections: [
      {
        title: "Separate the wireless populations",
        paragraphs: ["Inventory corporate, guest, building-system, and device networks. Record their authentication method, enrollment process, expected access, and physical coverage. A guest network may correctly offer internet access while incorrectly reaching internal services; a device network may have no human login but still reach a management plane."],
      },
      {
        title: "Test policy from a real client position",
        paragraphs: ["Use authorized test devices and accounts for each class of network. Check isolation between clients, access to internal addresses, certificate validation during enrollment, and what happens after a device is deprovisioned. Coordinate radio tests with operations to avoid interference with nearby networks and critical equipment."],
        points: ["Compare observed access with the documented network policy.", "Check whether a similar-looking access point or portal is detected and reported.", "Record signal location only as needed to explain the tested exposure."],
      },
      {
        title: "Hand off two kinds of fixes",
        paragraphs: ["Some findings require wireless configuration changes; others require segmentation or device lifecycle changes. [Wireless penetration testing](/services/wireless-pentesting) validates the radio and client path. [IoT and OT security](/services/iot-ot-security) addresses managed devices and operational constraints, while [network architecture review](/services/network-security-architecture) checks where the connected device can go next."],
      },
    ],
    action: { title: "Scope the wireless estate", text: "Include guest, corporate, and device networks with their expected access boundaries.", href: "/services/wireless-pentesting", label: "Review wireless testing" },
  }),
  toPost({
    slug: "security-staff-augmentation-role-design",
    title: "Security Staff Augmentation: Define the Work Before Hiring the Role",
    seoTitle: "Security Staff Augmentation Role Design",
    description: "A buyer guide for matching security analyst, engineer, or assessor capacity to specific deliverables and supervision.",
    category: "Engagement Guide",
    tags: ["Security Staffing", "Security Operations", "Hiring"],
    keywords: ["cybersecurity staffing services India", "security staff augmentation", "SOC analyst staffing India", "penetration tester contract staffing", "cybersecurity hiring scope"],
    lead: "Adding a security contractor does not solve an undefined queue. A useful staffing brief states the work, expected output, access level, owner, and handoff date before it asks for a job title.",
    sections: [
      {
        title: "Translate the backlog into a role",
        paragraphs: ["Separate ongoing operations from project work. Daily alert triage calls for shift coverage and escalation discipline; a six-week assessment needs a defined scope, evidence standard, and report. List the systems the person may access, the decisions they may make, and which decisions stay with an internal owner."],
      },
      {
        title: "Evaluate capability with work samples",
        paragraphs: ["For an analyst, use a sanitized alert and ask for triage, evidence, and escalation. For an engineer, ask for a detection rule or access review with a test plan. For an assessor, review a redacted finding and remediation advice. These work samples are more informative than a long list of tool names and do not require real customer data."],
        points: ["Specify hours, supervision, and incident escalation.", "Define deliverables and acceptance criteria.", "Plan knowledge transfer and access removal at the end of the assignment."],
      },
      {
        title: "Choose the delivery model",
        paragraphs: ["[Security staffing](/services/staffing-service) supplies named capacity for a defined role. [Managed SOC](/services/managed-soc) is suitable when the need is a continuous detection outcome, and [managed security services](/services/managed-security-services) can own a repeatable service rather than an individual seat. A [virtual security lead](/services/vciso) can help prioritize the backlog and supervise the work when internal leadership capacity is thin."],
      },
    ],
    action: { title: "Turn the backlog into a staffing brief", text: "Define deliverables, access, supervision, and exit criteria before sourcing.", href: "/services/staffing-service", label: "Review staffing service" },
  }),
];
