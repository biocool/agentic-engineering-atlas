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
    ]
  ]
});
