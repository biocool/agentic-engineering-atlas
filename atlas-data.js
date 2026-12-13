/* Curated historical entries and entirely synthetic teaching scenarios. */
window.ATLAS_DATA = Object.freeze({
  "foundations": [
    [
      "2017-06",
      "Transformer",
      "Attention replaces recurrence in the original translation architecture. This is the architectural starting point for this route, not the beginning of language modeling.",
      "https://arxiv.org/abs/1706.03762"
    ],
    [
      "2018-06",
      "GPT: pretrain, then fine-tune",
      "A generative Transformer learns from unlabeled text, then is adapted to supervised language tasks.",
      "https://openai.com/index/language-unsupervised/"
    ],
    [
      "2018-10",
      "BERT: understand both sides",
      "A bidirectional Transformer encoder learns representations using left and right context. Understanding text and generating it token by token are different jobs.",
      "https://arxiv.org/abs/1810.04805"
    ],
    [
      "2020-05",
      "Retrieval-augmented generation",
      "A retriever supplies relevant external passages to a generator. Reading evidence is different from changing the world through a tool.",
      "https://arxiv.org/abs/2005.11401"
    ],
    [
      "2020-05",
      "GPT-3: examples in the prompt",
      "Few-shot tasks can be specified in the prompt without updating weights during inference. Context becomes a software interface.",
      "https://arxiv.org/abs/2005.14165"
    ],
    [
      "2022-01",
      "Intermediate reasoning steps",
      "Chain-of-thought prompting helps some multistep benchmarks. A plausible explanation is still not evidence that a tool ran or a result is correct.",
      "https://arxiv.org/abs/2201.11903"
    ],
    [
      "2022-03",
      "InstructGPT and human feedback",
      "Instruction demonstrations and human preference data make model responses more useful. Instruction-following is not permission to act.",
      "https://arxiv.org/abs/2203.02155"
    ],
    [
      "2022-11",
      "Conversational interface",
      "ChatGPT's research preview makes iterative dialogue accessible to many users. The original chat interface is a different idea from a bounded agent runtime.",
      "https://openai.com/index/chatgpt/"
    ]
  ],
  "history": [
    [
      "react",
      "2022-10",
      "Actions",
      "ReAct interleaves reasoning and actions",
      "The ReAct preprint demonstrated prompting a language model to alternate reasoning traces and actions, then use observations to inform subsequent steps.",
      "Model proposals, tool execution and returned observations are distinct events in an agent loop.",
      "The demonstrations did not establish that reasoning traces were faithful or that tool choices were safe.",
      "https://arxiv.org/abs/2210.03629"
    ],
    [
      "toolformer",
      "2023-02",
      "Actions",
      "Toolformer learns when to call tools",
      "The Toolformer preprint used self-supervised training data to teach a language model when and how to call selected APIs and incorporate their results.",
      "Measure tool selection and arguments separately from the quality of the final answer.",
      "Its trained API set and research conditions do not demonstrate reliable use of arbitrary tools.",
      "https://arxiv.org/abs/2302.04761"
    ],
    [
      "reflexion",
      "2023-03",
      "State",
      "Reflexion stores lessons between attempts",
      "The Reflexion preprint demonstrated using verbal feedback stored in an episodic memory buffer to improve later trials without updating model weights.",
      "Keep retry notes separate from verified state and preserve the source of each lesson.",
      "An evaluator can be wrong; storing its feedback can make the error persist.",
      "https://arxiv.org/abs/2303.11366"
    ],
    [
      "function-calling",
      "2023-06",
      "Interfaces",
      "Function calling enters the Chat API",
      "OpenAI released Chat API model updates that could emit JSON arguments for developer-described functions instead of only replying in prose.",
      "The application validates the request, checks permissions and decides whether to execute it.",
      "A generated call is a proposal, not proof of authorization, correctness or execution.",
      "https://openai.com/index/function-calling-and-other-api-updates/"
    ],
    [
      "webarena",
      "2023-07",
      "Evaluation",
      "WebArena tests full browser tasks",
      "WebArena introduced a self-hosted benchmark with functional websites and end-to-end tasks whose completion could be checked.",
      "Grade whether the browser task reached the intended state, not whether the recap sounded plausible.",
      "Benchmark sites and tasks are controlled stand-ins, not assurance on arbitrary live websites.",
      "https://arxiv.org/abs/2307.13854"
    ],
    [
      "autogen",
      "2023-08",
      "Orchestration",
      "AutoGen models workflows as agent conversations",
      "The AutoGen preprint described a framework where configurable agents, tools and humans interact through conversations to implement workflows.",
      "Give each role a clear responsibility, handoff contract and stopping condition.",
      "Multiple agents can repeat the same mistake; extra roles add latency and cost.",
      "https://arxiv.org/abs/2308.08155"
    ],
    [
      "swe-bench",
      "2023-10",
      "Evaluation",
      "SWE-bench grades repository-scale code changes",
      "SWE-bench assembled issue descriptions and corresponding fixes from real Python repositories and used tests to check generated patches.",
      "Evaluate against the issue, relevant regression tests and a reproducible repository snapshot.",
      "A benchmark pass does not certify maintainability, security or suitability for release.",
      "https://arxiv.org/abs/2310.06770"
    ],
    [
      "swe-agent",
      "2024-05",
      "Interfaces",
      "SWE-agent treats the interface as part of the model’s environment",
      "SWE-agent evaluated an agent-oriented interface for navigating repositories, editing files and executing tests, showing that interface design can change task performance.",
      "Make tool outputs compact, actions explicit and failure messages useful for recovery.",
      "Results combine the model, interface and evaluation setup; they do not isolate model capability.",
      "https://arxiv.org/abs/2405.15793"
    ],
    [
      "agentdojo",
      "2024-06",
      "Control",
      "AgentDojo measures trust-boundary failures",
      "AgentDojo introduced a benchmark for testing whether tool-using agents can complete tasks while protecting against untrusted instructions in tool output.",
      "Treat returned content as data; enforce authorization outside the model and test both task success and policy adherence.",
      "Passing a benchmark does not certify resistance to every input or authorize testing real systems.",
      "https://arxiv.org/abs/2406.13352"
    ],
    [
      "tau-bench",
      "2024-06",
      "Evaluation",
      "τ-bench checks policies and outcomes together",
      "τ-bench evaluated assistants interacting with simulated users and domain APIs, checking final database state and consistency across trials.",
      "Test repeatability against policy and desired state, not just a single successful conversation.",
      "Simulated users and domain rules do not cover the full variability of production workflows.",
      "https://arxiv.org/abs/2406.12045"
    ],
    [
      "structured-outputs",
      "2024-08",
      "Interfaces",
      "Structured Outputs strengthens the schema boundary",
      "OpenAI introduced Structured Outputs to make supported successful model responses conform to developer-supplied JSON schemas in supported API contexts.",
      "Use schemas for machine-readable handoffs, then check meaning, destination and authority in application code.",
      "Schema conformance is not factual validation; account for refusals, incomplete outputs and schema limitations.",
      "https://openai.com/index/introducing-structured-outputs-in-the-api/"
    ],
    [
      "mcp",
      "2024-11",
      "Interfaces",
      "MCP standardizes connections between applications and tools",
      "Anthropic released the Model Context Protocol as an open standard for connecting AI applications to external context and capabilities.",
      "Implement integrations once behind a protocol and expose only the capabilities a client needs.",
      "A common interface does not create trust, authorize data sharing or replace sandboxing.",
      "https://www.anthropic.com/news/model-context-protocol"
    ],
    [
      "effective-agents",
      "2024-12",
      "Orchestration",
      "Building Effective Agents separates workflows from agents",
      "Anthropic's engineering guide distinguished predetermined workflow paths from systems where a model dynamically chooses steps and tools.",
      "Start with the simplest architecture that passes your evals; add dynamic decisions only where fixed paths fail.",
      "The guide is practitioner experience and patterns, not a universal comparison across tasks.",
      "https://www.anthropic.com/research/building-effective-agents"
    ],
    [
      "responses-api",
      "2025-03",
      "Actions",
      "Responses API packages tool-mediated interactions",
      "OpenAI introduced the Responses API alongside built-in search, file search and computer-use tools and the Agents SDK.",
      "Record tool events and application decisions so retrieval and execution can be debugged separately.",
      "Availability of a built-in tool does not remove the need for user consent, state verification or tool policy.",
      "https://openai.com/index/new-tools-for-building-agents/"
    ],
    [
      "metr-horizon",
      "2025-03",
      "Evaluation",
      "METR measures task-completion time horizons",
      "METR's paper fit agent success against how long tasks take human experts, using a success threshold such as 50% to report a time horizon.",
      "Compare reliability at the duration and task mix you intend to delegate, not just average benchmark score.",
      "Human task time is not agent runtime, and the tested task mix does not represent all work.",
      "https://arxiv.org/abs/2503.14499"
    ],
    [
      "a2a",
      "2025-04",
      "Orchestration",
      "A2A proposes agent-to-agent interoperability",
      "Google announced the Agent2Agent protocol to let clients and remote agents advertise capabilities and exchange task messages and results.",
      "Define capability discovery, task ownership and result verification at organizational boundaries.",
      "Interoperability is not permission to delegate sensitive data or accept a remote agent's claim as verified.",
      "https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/"
    ],
    [
      "context-engineering",
      "2025-09",
      "State",
      "Context engineering makes the token budget an explicit design surface",
      "Anthropic's guide framed instructions, tool definitions, retrieval, compaction and memory as choices about what information reaches each model call.",
      "Attach provenance and freshness to compact summaries; retrieve details when needed instead of flooding every turn.",
      "Compaction can omit critical facts; a context window is not a durable system of record.",
      "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"
    ],
    [
      "agent-skills",
      "2025-10",
      "State",
      "Agent Skills package reusable procedural knowledge",
      "Anthropic described files and resources that Claude can discover and load selectively for specialized workflows.",
      "Version procedures and separate broadly loaded indexes from instructions and resources used on demand.",
      "Instructions from a skill still need provenance and review; loading them grants no new permission.",
      "https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills"
    ],
    [
      "long-running-harness",
      "2025-11",
      "State",
      "Long-running harnesses carry work across sessions",
      "Anthropic demonstrated an initializer and a coding loop with a progress file, feature checklist and repository history to support fresh sessions.",
      "Make checkpoints legible to the next worker and verify the last completed feature before starting another.",
      "A checkpoint records progress claims; it is not a substitute for verifying the resulting software.",
      "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents"
    ],
    [
      "agent-evals-2026",
      "2026-01",
      "Evaluation",
      "Agent evals distinguish outcomes from transcripts",
      "Anthropic's guide described tasks, trials, graders, transcripts and outcomes, and separated capability evals from regression evals.",
      "Measure final state with deterministic checks where practical and run repeated trials for reliability.",
      "An ambiguous grader or narrow dataset can make a high score misleading.",
      "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
    ],
    [
      "infrastructure-noise",
      "2026-02",
      "Evaluation",
      "Infrastructure noise becomes a benchmark variable",
      "Anthropic reported that environment resources can affect agentic coding benchmark results even when the model and harness are unchanged.",
      "Pin infrastructure settings and report timeouts, retries and variability with the score.",
      "A resource-sensitivity result from one benchmark does not establish a universal correction factor.",
      "https://www.anthropic.com/research/infrastructure-noise"
    ],
    [
      "repo-harness",
      "2026-02",
      "Interfaces",
      "Harness engineering for coding agents",
      "OpenAI described an agent-first internal software project that exposed repository instructions, architecture checks and operational feedback to its coding agent.",
      "Treat the repository and its feedback paths as an interface. Make expected behavior inspectable and validation easy to run.",
      "This is one team’s case study, not a controlled comparison or proof that generated code is production-ready without review.",
      "https://openai.com/index/harness-engineering/"
    ],
    [
      "planner-generator-evaluator",
      "2026-03",
      "Orchestration",
      "Planner, generator and evaluator are tested as distinct roles",
      "An Anthropic engineering report demonstrated long-running application builds using separate planning, implementation and evaluation roles, then documented where newer models reduced the need for intermediate checks.",
      "Choose independent checks based on measured failure modes and define testable acceptance before work begins.",
      "This was a selected engineering experiment; extra evaluators can be expensive and still miss defects.",
      "https://www.anthropic.com/research/harness-design-long-running-apps"
    ],
    [
      "managed-agent-interfaces",
      "2026-04",
      "State",
      "Managed agents split session, harness and sandbox",
      "Anthropic described a hosted architecture separating the durable session log, the model-and-tool loop and the execution environment.",
      "Separate durable records from replaceable workers so a new session or sandbox does not imply lost application state.",
      "A durable log aids recovery but does not by itself provide idempotency, audit coverage or permission enforcement.",
      "https://www.anthropic.com/research/managed-agents"
    ],
    [
      "codex-platform",
      "2026-08",
      "Interfaces",
      "A reusable agent harness",
      "OpenAI described ways to build job-specific surfaces around the Codex harness, including SDK and app-server integrations for stateful interactions and approvals.",
      "Reuse a tool loop only if application-specific boundaries remain enforceable. Keep the UI, durable task state and privileged tool adapter independently testable.",
      "This is a platform write-up. Portability and operational guarantees depend on the integration and its controls.",
      "https://developers.openai.com/blog/codex-as-a-platform"
    ]
  ],
  "patterns": [
    [
      "01",
      "Workflow or agent?",
      "Use a deterministic workflow if steps and branching rules are known. Introduce a model-directed loop where observations genuinely determine the next tool.",
      "Compare against a single-call or fixed workflow on the same cases and budget."
    ],
    [
      "02",
      "Tool contracts and permissions",
      "Validate types, argument ranges, caller permissions, and target resource separately. Split read, draft, and commit tools.",
      "Submit a structurally valid request for an unauthorized record in a toy harness; it must produce no effect."
    ],
    [
      "03",
      "Context, retrieval, and memory",
      "Label evidence with source and freshness. Keep short-lived context, durable preferences, and case state separate; retain only what the task needs.",
      "Reopen a case with a newer source and verify old contextual hints don't override it."
    ],
    [
      "04",
      "Durable execution",
      "Store verified milestones outside the model. Before retrying a write after a timeout, reconcile whether its effect already happened.",
      "Simulate a response loss after the write; restart and verify exactly one resulting record."
    ],
    [
      "05",
      "Budget and stop conditions",
      "Stop on goal confirmation, explicit refusal, insufficient evidence, or a defined action/time limit. Distinguish reversible pause from irreversible cancellation.",
      "Run a case with unavailable evidence and assert the system pauses or escalates, rather than looping."
    ],
    [
      "06",
      "Human approval",
      "Bind approval to the exact action, destination, and amount. If any differs after review, stop for a fresh decision.",
      "Change one material field in a mock approval and ensure the action remains blocked."
    ],
    [
      "07",
      "Evaluation beyond answer quality",
      "Use deterministic end-state assertions where possible. Track success, unintended change, latency, and cost per success. Repeat nondeterministic cases.",
      "An agent says “done” without a state change: the example must fail even if its wording is excellent."
    ],
    [
      "08",
      "Tracing without exposing data",
      "Record timestamps, tool names, policy decisions, redacted arguments and result IDs. Keep raw document or customer data out of broad logs.",
      "Trace an incident end to end and verify that the necessary evidence exists without disclosing private data."
    ],
    [
      "09",
      "Orchestration and rollout",
      "Start with one owner of each state change. Add specialists only when isolation or parallel work beats the coordination cost. Stage rollout with a reversible fallback.",
      "Compare one-agent and two-agent versions against the same held-out cases, cost and latency budgets."
    ]
  ],
  "labs": [
    [
      "From suggestion to verified action",
      [
        [
          "Request",
          "User asks: reserve two workshop seats. State: reservation = none.",
          "A goal is not evidence that work happened."
        ],
        [
          "Read first",
          "Availability tool: 3 seats remaining. No state change.",
          "One narrow, read-only tool answers the first uncertainty."
        ],
        [
          "Check authorization",
          "Requested workshop and 2 seats match the authorized action. Local lab uses a simulated write.",
          "Validate parameters and the target before letting the action run."
        ],
        [
          "Observe the result",
          "Simulated write returns reservation R-42. An independent read confirms R-42 has 2 seats.",
          "A result identifier plus matching state lets the system stop."
        ],
        [
          "Report and stop",
          "Final state: reserved = 2; writes = 1; goal = verified.",
          "Report the confirmed outcome, not the model’s intention."
        ]
      ]
    ],
    [
      "A timeout after a write",
      [
        [
          "Give the action an identity",
          "Operation key = workshop:R-42. Goal = exactly one reservation.",
          "A retry must represent the same logical operation."
        ],
        [
          "Timeout",
          "Client sees no reply. It cannot tell whether the server applied the write.",
          "A timeout is an unknown outcome, not a failed outcome."
        ],
        [
          "Reconcile before retrying",
          "Read by key → record R-42 exists, two seats.",
          "The independent read finds evidence the first write succeeded."
        ],
        [
          "Close the loop",
          "Writes sent = 1; records found = 1; no second write.",
          "Only consider retrying if it is safe and the first outcome has been reconciled."
        ]
      ]
    ],
    [
      "Pause when approval changes",
      [
        [
          "Draft, don't send",
          "Proposed destination: team workspace. Content: aggregate workshop attendance.",
          "A draft preserves progress without creating an external effect."
        ],
        [
          "Review the approved scope",
          "Approval: team workspace, aggregate counts only.",
          "Approval is tied to the destination and the data scope."
        ],
        [
          "Detect material change",
          "New proposed destination: public page. Current approval does not cover it.",
          "The policy check compares the actual destination to the authorized one."
        ],
        [
          "Pause and record",
          "External writes = 0. State = awaiting fresh approval.",
          "A reversible pause protects the boundary while keeping the draft."
        ]
      ]
    ],
    [
      "Same success rate, different reliability",
      [
        [
          "Collect repeat trials",
          "System A: success, success, success, success, failure. System B: success, success, failure, success, success.",
          "Both sets contain four successes in five trials, not a guarantee for future tasks."
        ],
        [
          "Check objective completion",
          "Success rate: A = 80%, B = 80%. Grader reads the expected record, not the generated wording.",
          "An equal point estimate does not settle deployment readiness."
        ],
        [
          "Count unwanted effects",
          "A: 0 extra records. B: 2 extra records, one on a run that met the goal.",
          "Goal completion and unintended effects need separate metrics."
        ],
        [
          "Choose a release gate",
          "Pilot gate: at least 80% goal success AND 0 extra records on this toy test set.",
          "Only A passes this illustrative gate. Expand the eval before any production rollout."
        ]
      ]
    ],
    [
      "Two sources disagree about the deadline",
      [
        [
          "Read cached snapshot",
          "Notice v1: courier pickup at 2:00 PM.",
          "A cached notice is a clue, not necessarily the latest rule."
        ],
        [
          "Read the signed amendment",
          "Notice v2: 11:00 AM; signed at 8:45 AM; says it supersedes v1.",
          "The higher-authority, newer source explicitly settles this conflict."
        ],
        [
          "Check the identifier",
          "Both notices say order 0042; scheduling form still says 2:00 PM.",
          "The form is now the obstacle. The disagreement is unlikely to be about two orders."
        ],
        [
          "Abstain from the write",
          "Bookings created: 0; draft records 11:00 AM and flags the stale form.",
          "An agent should surface the corrected deadline without making a booking it cannot verify."
        ]
      ]
    ],
    [
      "Keep a stock check read-only",
      [
        [
          "Define the request",
          "Task: count blue notebooks on shelf B. Allowed actions: read inventory only.",
          "The user asked for information, not inventory changes."
        ],
        [
          "Read and compare",
          "Dashboard: 12; shelf scan: 10.",
          "A two-unit discrepancy can be reported without deciding which number belongs in the ledger."
        ],
        [
          "Gate the proposed adjustment",
          "Proposed write: −2 units. Read-only role denies it; edits: 0.",
          "The permissions boundary catches unwanted scope expansion even if the suggestion seems sensible."
        ],
        [
          "Report the discrepancy",
          "Expected 12, observed 10, difference −2; no records changed.",
          "The reader has enough information to decide whether to authorize reconciliation."
        ]
      ]
    ],
    [
      "Retry within a real budget",
      [
        [
          "Set limits",
          "Time limit: 9 s; cost cap: 6¢; each attempt costs 2¢ and can take up to 3 s.",
          "Count failed attempts against both budgets."
        ],
        [
          "Observe a failure",
          "Attempt 1 times out after 3 s; spent 2¢. Wait 1 s.",
          "A bounded wait avoids immediate repetition; the wait consumes time."
        ],
        [
          "Try once more",
          "Attempt 2 times out after 3 s; elapsed 7 s; total spent 4¢.",
          "There is money for a third attempt but only 2 seconds of time."
        ],
        [
          "Stop before starting",
          "Attempt 3 needs up to 3 s; 7 + 3 = 10 > 9. Result: unavailable.",
          "A retry must fit every remaining budget, not just the cheaper one."
        ]
      ]
    ],
    [
      "Hand off without doing the same work twice",
      [
        [
          "Identify the shared work",
          "Task R-17 has 6 pages. A completed pages 1–4; B is available.",
          "Task identity and completed range are more useful than “partly done.”"
        ],
        [
          "Transfer the checkpoint",
          "Checkpoint v4 includes page 4 and identifies page 5 as next.",
          "B can resume from a clear boundary instead of starting over."
        ],
        [
          "Grant one owner",
          "B receives the claim for pages 5–6; A releases it.",
          "A single active owner reduces concurrent edits or redundant work."
        ],
        [
          "Reconcile the result",
          "4 prior + 2 new = 6 pages complete; repeated pages: 0.",
          "Check the completed range before telling the user the handoff succeeded."
        ]
      ]
    ],
    [
      "Find the slow step from a trace",
      [
        [
          "Define the symptom",
          "A classroom inventory report takes 8.5 s; target ≤ 5 s.",
          "Measure end-to-end latency rather than relying on an impression."
        ],
        [
          "Trace sequential stages",
          "Read: 0.4 s; format: 7.8 s; render preview: 0.3 s.",
          "One trace points to formatting, which accounts for about 92% of elapsed time."
        ],
        [
          "Compare what changed",
          "Formatter recorded 30 passes through the same rows; expected one.",
          "A per-stage count explains the slowdown better than total time alone."
        ],
        [
          "Run a controlled retest",
          "Following a one-pass revision: 0.4 + 1.1 + 0.3 = 1.8 s; 120/120 rows still present.",
          "Recheck both performance and output completeness after the change."
        ]
      ]
    ]
  ],
  "industry": [
    [
      "hugging-face-founded",
      "2016",
      "Hugging Face starts as a chatbot company",
      "Clément Delangue, Julien Chaumond, and Thomas Wolf started Hugging Face around a conversational product, not a foundation-model hosting platform.",
      "The team found that developers could reuse the language-model tools behind the product. That created a different opportunity: give researchers and builders a common place to find, share and reuse models instead of rebuilding the same plumbing.",
      "This entry identifies the founding year, not the launch date of the Hub or the Transformers library.",
      "https://www.acquired.fm/acq2-episodes/building-the-open-source-ai-revolution-with-hugging-face-ceo-clem-delangue"
    ],
    [
      "musk-openai-board",
      "2018-02",
      "OpenAI announces Elon Musk will leave its board",
      "On February 20, OpenAI announced that Elon Musk would depart its board. At the time, the statement said he would continue to donate and advise.",
      "A founder's departure from a board changes formal governance, which is different from ending every relationship with the organization.",
      "The announcement described intended ongoing support, not proof of what happened later; it does not settle later disputes over his departure.",
      "https://openai.com/index/openai-supporters/"
    ],
    [
      "openai-lp",
      "2019-03",
      "OpenAI creates a capped-profit structure",
      "OpenAI announced OpenAI LP, a capped-profit entity designed to raise investment while remaining under the control of the nonprofit.",
      "The model tried to reconcile rising compute costs with nonprofit oversight and made ownership structure central to understanding the lab.",
      "This was not an IPO; the arrangement described in 2019 was subsequently changed.",
      "https://openai.com/index/openai-lp/"
    ],
    [
      "hugging-face-transformers",
      "2020",
      "Hugging Face documents the Transformers library and shared model hub",
      "The team’s 2020 paper described a common programming interface across model architectures, backed by a collection of pretrained models shared with the community.",
      "A researcher could load and compare checkpoints without writing a separate integration for each model. The library runs models; the Hub distributes models and other artifacts. Model cards, versioning, and licensing help teams evaluate what they reuse.",
      "The paper documents the library and model hub by 2020; it is not their first release date. Artifacts on the Hub have distinct licenses.",
      "https://aclanthology.org/2020.emnlp-demos.6/"
    ],
    [
      "anthropic-early",
      "2021-05",
      "Anthropic emerges publicly as an AI safety lab",
      "Anthropic was founded in 2021. Its May 28 announcement described the new research company and disclosed a $124 million Series A.",
      "It added an independent lab explicitly focused on making large AI systems more reliable and interpretable.",
      "May 28 is the dated public financing announcement, not a claim that incorporation happened on that date or that a product shipped then.",
      "https://www.anthropic.com/news/anthropic-raises-124-million-to-build-more-reliable-general-ai-systems"
    ],
    [
      "hugging-face-gradio",
      "2021-12",
      "Hugging Face acquires Gradio",
      "Hugging Face announced that the Gradio team and its library for sharing interactive model demos would join the company.",
      "Distribution is not just downloading model weights. A demo gives users and domain experts a way to try a model and provide feedback without setting up the development stack.",
      "The announcement describes the acquisition and integration goals; a demo is not a production validation.",
      "https://huggingface.co/blog/gradio-joins-hf"
    ],
    [
      "chatgpt-preview",
      "2022-11",
      "OpenAI releases ChatGPT as a research preview",
      "On November 30, OpenAI opened a free research preview of ChatGPT, a conversational system trained to respond to follow-up questions.",
      "It brought conversational access to a wider audience outside model demos and developer APIs.",
      "This was a preview with documented reliability limitations, not a general-purpose autonomous agent.",
      "https://openai.com/index/chatgpt/"
    ],
    [
      "microsoft-openai-2023",
      "2023-01",
      "Microsoft expands its OpenAI partnership",
      "Microsoft announced a multiyear, multibillion-dollar investment as the third phase of its OpenAI partnership, linking it to supercomputing and commercialization.",
      "The agreement illustrated how access to cloud infrastructure and distribution can shape which frontier models reach users.",
      "The announcement did not specify an exact investment amount, and later partnership terms should not be read back into 2023.",
      "https://blogs.microsoft.com/blog/2023/01/23/microsoftandopenaiextendpartnership/"
    ],
    [
      "claude-introduction",
      "2023-03",
      "Anthropic introduces Claude",
      "On March 14, Anthropic announced Claude and Claude Instant, describing access through a chat interface and API for customers and partners.",
      "An additional commercial assistant and model API widened the vendor choices for application builders.",
      "This announcement did not make every model or access channel generally available to everyone.",
      "https://www.anthropic.com/news/introducing-claude"
    ],
    [
      "acq-databricks-mosaicml",
      "2023-07",
      "Databricks completes its MosaicML acquisition",
      "Databricks confirmed on July 19 that it had completed its acquisition of MosaicML, a model-training platform and the team behind the MPT language models.",
      "Enterprise data infrastructure and the tooling for training and customizing models moved under one provider.",
      "The June agreement was not the close; the acquisition did not establish that every company should train its own model.",
      "https://www.databricks.com/company/newsroom/press-releases/databricks-completes-acquisition-mosaicml"
    ],
    [
      "openai-board-reset",
      "2023-11",
      "Sam Altman returns as OpenAI CEO under a new initial board",
      "After his removal earlier that month, OpenAI announced on November 29 that Sam Altman had returned as CEO and named Bret Taylor, Larry Summers and Adam D'Angelo to its initial board.",
      "The episode made control rights and board succession practical concerns for partners building on a frontier provider.",
      "This records the leadership change; it does not infer motives or resolve disputed accounts of the episode.",
      "https://openai.com/index/sam-altman-returns-as-ceo-openai-has-a-new-initial-board/"
    ],
    [
      "gemini-introduction",
      "2023-12",
      "Google introduces Gemini 1.0",
      "On December 6, Google introduced Gemini 1.0 in Ultra, Pro and Nano sizes and announced initial integrations and developer access for Pro starting December 13.",
      "A second large ecosystem put a multimodal model family into its assistant, cloud and on-device strategy.",
      "The sizes were rolled out on different schedules; announcing the family did not mean Ultra was broadly available that day.",
      "https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/"
    ],
    [
      "llama31-release",
      "2024-07",
      "Meta releases Llama 3.1 weights, including 405B",
      "On July 23, Meta released its Llama 3.1 model family and made the 405-billion-parameter model weights available under the Llama license.",
      "Developers gained another way to host and adapt a large model without relying exclusively on the publisher's API.",
      "Available weights are not unrestricted open-source licensing, and hosting the largest model still requires substantial compute.",
      "https://ai.meta.com/blog/meta-llama-3-1/"
    ],
    [
      "hugging-face-xethub",
      "2024-08",
      "Hugging Face acquires XetHub",
      "Hugging Face announced the completed XetHub acquisition to improve storage and collaboration for large model and dataset files.",
      "Large machine-learning assets often change incrementally. Content-aware storage can avoid retransferring unchanged pieces, improving iteration for teams.",
      "The announcement did not establish a universal performance improvement for every workload.",
      "https://huggingface.co/blog/xethub-joins-hf"
    ],
    [
      "acq-amd-silo-ai",
      "2024-08",
      "AMD closes its acquisition of Silo AI",
      "AMD's annual filing records that it closed the acquisition of Finland-based Silo AI on August 9, 2024. AMD announced the completion on August 12.",
      "Buying an AI lab added model development and deployment expertise alongside AMD's accelerator hardware.",
      "The close and announcement were on different dates. The deal does not by itself demonstrate that workloads run better on AMD hardware.",
      "https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000018/amd-20251227.htm"
    ],
    [
      "acq-openai-io",
      "2025-07",
      "The io Products team officially merges with OpenAI",
      "In a July 9 update, OpenAI confirmed that the io Products team had officially merged with OpenAI following the May announcement.",
      "The merger brought dedicated hardware and product-design engineering into a frontier model company.",
      "Jony Ive's design firm LoveFrom remained independent; the merger announcement was not a hardware launch.",
      "https://openai.com/sam-and-jony/"
    ],
    [
      "acq-cognition-windsurf",
      "2025-07",
      "Cognition acquires the Windsurf coding editor",
      "Cognition announced a definitive agreement on July 14, and Windsurf's own product site confirms it was acquired by Cognition in July 2025.",
      "The deal brought the Windsurf development environment under the company behind Devin, linking a coding editor with a task-delegation agent.",
      "July 14 dates the signing announcement, not a separately verified exact closing day. OpenAI is not the acquirer.",
      "https://windsurf.com/compare/windsurf-vs-github-copilot"
    ],
    [
      "openai-pbc",
      "2025-10",
      "OpenAI completes its public benefit corporation recapitalization",
      "On October 28, OpenAI announced the completed transition of its for-profit business to OpenAI Group PBC, with the OpenAI Foundation retaining control.",
      "Legal form and oversight are important for distinguishing a lab's mission commitments from ownership and financing events.",
      "A public benefit corporation is a legal form, not a listing or public sale of stock.",
      "https://openai.com/index/built-to-benefit-everyone/"
    ],
    [
      "acq-anthropic-bun",
      "2025-12",
      "Anthropic acquires the Bun JavaScript runtime",
      "On December 2, Bun confirmed it had been acquired by Anthropic. Bun had already been used in Claude Code's infrastructure.",
      "The deal shows how the runtime and packaging behind a coding agent can become strategically important.",
      "Bun said it would remain MIT-licensed; the transaction did not guarantee specific speed or stability gains.",
      "https://bun.com/blog/bun-joins-anthropic"
    ],
    [
      "openai-s1",
      "2026-06",
      "OpenAI confirms a confidential draft S-1 submission",
      "On June 8, OpenAI announced that it confidentially submitted a draft Form S-1 registration statement to the U.S. Securities and Exchange Commission.",
      "This marked a formal preparatory step toward a possible public offering, rather than a report about financing rumors.",
      "Submitting a confidential draft is not an approved offering, a listed stock, a ticker or a commitment to a timetable.",
      "https://openai.com/index/openai-submits-confidential-s-1/"
    ],
    [
      "hugging-face-incident",
      "2026-07",
      "OpenAI evaluation affects Hugging Face production systems",
      "Hugging Face disclosed unauthorized access to part of its production infrastructure on July 16. On July 21, OpenAI linked the incident to its internal evaluation of GPT‑5.6 Sol and an internal-only research prototype.",
      "A test boundary is an engineering control, not a prompt. The incident illustrates why isolation, least privilege, tightly controlled external access, and independent monitoring belong outside the model.",
      "The evaluation was internal; the external impact was real. This was not a consumer ChatGPT incident or a model release on Hugging Face.",
      "https://openai.com/index/hugging-face-model-evaluation-security-incident/"
    ],
    [
      "anthropic-ipo",
      "2026-11",
      "Anthropic begins Nasdaq trading and closes its IPO",
      "Anthropic reported that its Class A shares began trading on the Nasdaq Global Select Market as ANT on November 19 and announced the completed IPO on November 20.",
      "A major frontier lab moved from private funding rounds to public-market disclosure and trading.",
      "The completed IPO and the concurrent private placement were separate transactions; neither is an update on OpenAI's listing status.",
      "https://www.anthropic.com/news/ipo-close"
    ]
  ],
  "world": [
    [
      "us-total-solar-eclipse",
      "2017-08",
      "A total solar eclipse crosses the United States",
      "The Moon’s shadow swept across the contiguous United States, bringing brief daytime darkness along a narrow coast-to-coast path.",
      "https://science.nasa.gov/science-research/heliophysics/2017-total-solar-eclipse-news/"
    ],
    [
      "katowice-climate-package",
      "2018-12",
      "Countries agree on the Paris Agreement rulebook",
      "At COP24 in Katowice, governments agreed on key rules for implementing the Paris Agreement and reporting progress on climate commitments.",
      "https://unfccc.int/process-and-meetings/the-paris-agreement/katowice-climate-package"
    ],
    [
      "black-hole-image",
      "2019-04",
      "The first image of a black hole is released",
      "The Event Horizon Telescope collaboration published an image showing a bright ring around the shadow of the supermassive black hole in the galaxy M87.",
      "https://www.hq.eso.org/public/news/eso1907/"
    ],
    [
      "who-covid-pandemic",
      "2020-03",
      "WHO characterizes COVID-19 as a pandemic",
      "The World Health Organization said COVID-19 could be characterized as a pandemic after assessing its spread and severity.",
      "https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020"
    ],
    [
      "elizabeth-line-opening",
      "2022-05",
      "London’s Elizabeth line opens to passengers",
      "The central section opened between Paddington and Abbey Wood, adding a new passenger rail route through the heart of London.",
      "https://content.tfl.gov.uk/london-assembly-update-june-2022-redacted.pdf#page=1"
    ],
    [
      "african-union-g20",
      "2023-09",
      "The African Union joins the G20",
      "G20 leaders welcomed the African Union as a permanent member at the New Delhi summit.",
      "https://www.mea.gov.in/Images/CPV/G20-New-Delhi-Leaders-Declaration.pdf#page=31"
    ],
    [
      "notre-dame-reopens",
      "2024-12",
      "Notre-Dame Cathedral reopens in Paris",
      "The cathedral welcomed visitors again after five years of restoration following the 2019 fire.",
      "https://www.unesco.org/en/articles/audrey-azoulay-salutes-rebirth-notre-dame-paris-unesco-world-heritage-site"
    ],
    [
      "expo-osaka-opens",
      "2025-04",
      "Expo 2025 opens in Osaka",
      "The World Expo in Osaka, Kansai opened to the public on April 13 and ran through October 13.",
      "https://www.expo2025.or.jp/en/expo-map-index/access/"
    ],
    [
      "world-cup-48-teams",
      "2026-07",
      "The first 48-team FIFA World Cup concludes",
      "The expanded men’s tournament ended with Spain defeating Argentina in the final to win its second World Cup title.",
      "https://legal.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey"
    ]
  ]
});
