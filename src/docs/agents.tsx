import type { DocGroup } from "./types";
import { DataTable, Note, StepList } from "./types";

export const agentsGroup: DocGroup = {
  title:"Agents and orchestration",
  description:"The agent runtime, orchestration plane, budgets and communication model.",
  items:[
    {
      slug:"agents",title:"Agent architecture",summary:"How Workflo defines agent roles, profiles, tools, permissions and evidence.",status:"design",
      sections:[
        {id:"what-is-agent",title:"What is a Workflo agent?",body:<>
          <p>An agent is a bounded worker that performs one defined part of a verification workflow. It is not an unrestricted assistant with access to every system. Its role, input, output schema, tools, policy permissions and resource budget should be defined before it is scheduled.</p>
          <p>Some agents may be deterministic inspectors. Others may use a model to propose or analyse work. A model suggestion is not itself a verified result: it must be validated against schemas, policy and, where applicable, a real execution or check.</p>
        </>},
        {id:"agent-contract",title:"The agent contract",body:<>
          <DataTable headers={["Contract element","What it defines"]} rows={[
            ["Identity","Stable agent ID, version and owning registry."],
            ["Role","The bounded responsibility, such as admission inspection, QA planning or result analysis."],
            ["Inputs","The exact task, run, revision, policy and permitted context the agent receives."],
            ["Tools","An allow-list of typed tools with validated arguments and side-effect rules."],
            ["Output","A versioned response schema, status, evidence references and error taxonomy."],
            ["Budget","Limits for elapsed time, tool calls, retries, output and applicable compute / inference usage."],
            ["Permissions","Project, environment and resource scopes required to perform the task."],
            ["Evidence","What the agent records so a reviewer can reproduce or independently inspect its conclusions."]
          ]}/>
        </>},
        {id:"current-agent",title:"What is implemented now: admission inspection",body:<>
          <p>The current working implementation includes a deterministic admission-consistency inspection mission. The control plane loads the worker mission runtime, builds a built-in organisation-scoped registry and selects one immutable built-in profile. The profile contains one task and one tool. It inspects the authoritative run, attempt, commit, policy and admission-event bindings.</p>
          <p>The agent verifies consistency of the admitted record. It does not check out the repository, run the customer's test suite, exercise the live application, prove isolation or issue a trusted production receipt.</p>
          <DataTable headers={["Property","Current inspection mission"]} rows={[
            ["Execution mode","Deterministic; no model inference is needed for the built-in admission inspector."],
            ["Profile","One immutable built-in profile."],
            ["Task count","One bounded task; the tested plan declares max_parallel_tasks = 1."],
            ["Inputs","Run ID, attempt identity, commit, policy digest, admission event and project / organisation context."],
            ["Output","Structured inspection report, mission/task status, usage/budget data and development-only evidence."],
            ["Evidence label","DEVELOPMENT_ONLY."]
          ]}/>
        </>},
        {id:"agent-types",title:"The intended agent family",body:<>
          <p>The complete Workflo platform is intended to support specialised agents that cooperate through the orchestrator rather than acting as independent, ungoverned processes. The agent family should be built around the product workflow, not around a marketing count of agents.</p>
          <DataTable headers={["Agent role","Responsibility","Required boundary"]} rows={[
            ["Admission inspector","Check that the request, selected revision, attempt and policy match the authoritative admission record.","Read-only; deterministic; cannot rewrite admission or policy."],
            ["QA planner","Translate approved verification objectives into a bounded plan of checks and probes.","Proposes a plan; the orchestrator validates it before execution."],
            ["Application / test executor","Run the authorised test or probe tasks in the selected sandbox.","Only inside the assigned sandbox; no arbitrary host access."],
            ["Runtime observer","Collect relevant runtime, log, activity and resource observations.","Read only to the extent possible; redact sensitive output."],
            ["Evidence verifier","Check that required evidence exists and matches the expected bindings.","Does not infer success from a missing artifact."],
            ["Decision analyst","Summarise verified findings, risks and unresolved uncertainty for human review.","May explain; cannot bypass policy or authorise production release."]
          ]}/>
          <Note title="Agent count is not the architecture">Each role should exist only when it owns a distinct task and evidence contract. Avoid duplicate agents that inspect the same inputs without a clear arbitration rule.</Note>
        </>},
        {id:"agent-status",title:"What still needs to be built",body:<>
          <p>The admission-inspection mission is a working foundation, not the completed agent platform. Remaining engineering work includes multi-profile registry governance, dependency-aware multi-task plans, safe agent-to-agent handoffs, cross-agent artifact provenance, budget aggregation, cancellation and retry semantics across the whole mission, and real QA/application execution on an authorised runner.</p>
          <p>The final implementation should add those capabilities to the existing mission system. The production-closure plan explicitly says not to create a second mission system or expand tool access before the current mission qualification and security gates are closed.</p>
        </>}
      ]
    },
    {
      slug:"orchestrator",title:"Orchestrator plane",summary:"The control system that schedules agents, tasks, sandboxes, budgets and evidence.",status:"design",
      sections:[
        {id:"orchestrator-purpose",title:"What the orchestrator is responsible for",body:<>
          <p>The orchestrator is the authority for a multi-step Workflo mission. Agents perform bounded tasks; the orchestrator decides which task may run, what input it receives, which sandbox it uses, how much budget it can consume, what happens when it fails and whether the mission can be considered complete.</p>
          <p>The orchestrator must not rely on an agent's self-reported status as the sole source of truth. It should reconcile task state against its durable mission record, execution events, budgets and evidence references.</p>
        </>},
        {id:"orchestrator-flow",title:"Target orchestration lifecycle",body:<>
          <StepList items={[
            {title:"Accept and authenticate",detail:"Bind the request to the real user, organisation, project, run, attempt and idempotency key."},
            {title:"Resolve policy and registry",detail:"Select an immutable mission profile and versioned agent registry permitted by the project and environment."},
            {title:"Compile a plan",detail:"Create a typed dependency graph with explicit inputs, outputs, gates, retry policy and maximum parallelism."},
            {title:"Allocate resources",detail:"Reserve the approved sandbox, runner capability and budget before dispatch. Fail closed when a required resource is absent."},
            {title:"Schedule tasks",detail:"Dispatch only tasks whose dependencies are complete and whose grants and budgets remain valid."},
            {title:"Coordinate and reconcile",detail:"Collect typed agent messages and evidence references; handle retries, timeouts, cancellation and worker loss idempotently."},
            {title:"Verify and finalise",detail:"Check required tasks, output schemas, policy, evidence digests and teardown state before recording the mission outcome."},
            {title:"Expose the result",detail:"Publish a user-readable report while keeping mission status, QA outcome and evidence trust distinct."}
          ]}/>
        </>},
        {id:"orchestrator-components",title:"Required components",body:<>
          <DataTable headers={["Component","Responsibility","Failure behaviour"]} rows={[
            ["Mission API / admission","Authenticate and create a durable mission record.","Reject invalid or unauthorised requests; return the existing mission on an identical idempotent retry."],
            ["Registry and profile resolver","Resolve immutable agent and task definitions.","Reject missing, duplicate, revoked or incompatible profiles."],
            ["Plan compiler","Validate dependencies, typed inputs and maximum parallelism.","Reject cycles, missing dependencies, invalid schemas or unsafe plans."],
            ["Scheduler / dispatcher","Lease and dispatch eligible tasks to authorised workers.","Do not dispatch if the lease, grant, budget or sandbox is invalid."],
            ["Budget manager","Enforce aggregate and per-task ceilings.","Stop or block a task before an over-budget side effect."],
            ["Message and artifact router","Deliver authenticated, schema-valid messages and artifact references.","Reject unknown senders, stale messages, duplicate effects and oversized payloads."],
            ["Reconciler","Recover mission state after process or worker loss.","Mark uncertain work as unknown / interrupted until reconciled; never infer success."],
            ["Evidence finaliser","Bind mission output, events and digests into a final record.","Do not publish verified evidence if any required artifact or integrity check is missing."]
          ]}/>
        </>},
        {id:"current-orchestrator",title:"Current implementation boundary",body:<>
          <p>The current mission service creates an organisation-scoped mission, resolves a single built-in admission-inspection profile and invokes the worker mission supervisor. The tested plan is single-task and single-concurrency. The API serialises duplicate mission creation by project and idempotency key, publishes a complete private evidence file using atomic rename and persists the resulting status and usage.</p>
          <p>That is a meaningful orchestration foundation, but it is not yet a general multi-agent scheduler. The mission reliability report identifies hard-crash recovery and filesystem/database reconciliation as open. The production-closure plan also requires mission golden cases, policy negatives, cancellation and budget exhaustion tests before expanding the workflow.</p>
        </>},
        {id:"orchestrator-final",title:"Completion criteria for the orchestrator",body:<>
          <ul><li>Versioned mission and task state machines with explicit transition rules.</li><li>Durable task leases, heartbeat expiry, stale-worker fencing and safe redelivery.</li><li>Dependency graph validation, bounded parallelism and deterministic scheduling.</li><li>Project, organisation, policy and runner authorisation checked at every dispatch.</li><li>Budgets reserved before work and reconciled after the task, including aggregate mission ceilings.</li><li>Idempotent task start, completion, retry and cancellation.</li><li>Recovery and reconciliation after hard process death at every persistence boundary.</li><li>Mission completion only after required evidence and teardown checks have been verified.</li></ul>
        </>}
      ]
    },
    {
      slug:"agent-communication",title:"Agent-to-agent communication",summary:"The proposed protocol for agents to exchange task outputs safely through Workflo.",status:"planned",
      sections:[
        {id:"communication-principle",title:"Agents should communicate through a governed channel",body:<>
          <p>Agents should not exchange unrestricted free-form prompts, hidden state or direct credentials. Their coordination should pass through the orchestrator using versioned message envelopes and typed artifact references. The orchestrator must authenticate the sender, check the recipient and mission scope, validate the schema, enforce message and budget limits and record the handoff.</p>
          <p>This makes communication inspectable and recoverable. It also prevents one agent from quietly changing another agent's task, widening its permissions or treating an unverified suggestion as an authoritative result.</p>
        </>},
        {id:"envelope",title:"Proposed message envelope",body:<>
          <DataTable headers={["Field","Purpose"]} rows={[
            ["schema_version","Identifies the message schema and compatibility contract."],
            ["message_id","Unique message identity for deduplication."],
            ["mission_id / run_id / attempt_id","Binds the message to one authorised mission and execution."],
            ["sender_agent_id / sender_task_id","Identifies the authorised producer."],
            ["recipient_agent_id / recipient_task_id","Identifies the intended consumer or orchestrator queue."],
            ["correlation_id / causation_id","Connects the message to the parent request and triggering event."],
            ["message_type","Typed intent such as task_result, evidence_ready, clarification_required or task_blocked."],
            ["payload_schema / payload","Versioned, bounded data validated before delivery."],
            ["artifact_refs","References to stored evidence by ID, media type, size and digest; not arbitrary local file paths."],
            ["budget_snapshot","Remaining task and mission limits relevant to the handoff."],
            ["created_at / deadline","Timestamp and expiry so stale messages can be rejected."],
            ["idempotency_key","Prevents a retry from applying the same side effect twice."]
          ]}/>
        </>},
        {id:"message-types",title:"Recommended message types",body:<>
          <DataTable headers={["Message type","Meaning","Expected orchestrator action"]} rows={[
            ["task.requested","A task is ready to be scheduled.","Validate dependencies, grant, sandbox and budget before dispatch."],
            ["task.accepted","A worker accepted the lease.","Record worker identity and lease expiry."],
            ["task.progress","A bounded progress update.","Append activity; do not treat it as a result."],
            ["task.result","A task returned a typed result.","Validate schema, identity, budget and evidence references."],
            ["evidence.published","An artifact is available.","Verify storage identity, size, digest and classification."],
            ["task.blocked","A required permission or dependency is missing.","Block and explain; do not silently downgrade policy."],
            ["task.failed","A task failed or timed out.","Apply the explicit retry policy or terminate dependent tasks."],
            ["task.cancelled","A cancellation was acknowledged.","Wait for verified stop and teardown before finalising."]
          ]}/>
        </>},
        {id:"handoff",title:"A safe handoff example",body:<>
          <StepList items={[
            {title:"Planner proposes a QA plan",detail:"It emits a schema-valid plan with the repository revision, selected profile and requested checks."},
            {title:"Orchestrator validates it",detail:"The plan is checked against policy, allowed tools, maximum task count, dependencies and aggregate budget."},
            {title:"Orchestrator schedules the executor",detail:"The executor receives only its assigned task, required artifact references and a scoped grant."},
            {title:"Executor publishes its result",detail:"The executor emits typed status and evidence references. It does not write directly into another agent's memory."},
            {title:"Verifier inspects the evidence",detail:"The verifier checks the evidence and reports pass, fail, incomplete or not assessed with explicit reasons."},
            {title:"Orchestrator reconciles the mission",detail:"It records the handoff, aggregates budget and finalises only when all required tasks and teardown conditions are accounted for."}
          ]}/>
        </>},
        {id:"communication-security",title:"Security and reliability requirements",body:<>
          <ul><li>Authenticate agent identity and task lease on every message.</li><li>Enforce mission, project and organisation scope at the broker.</li><li>Use typed schemas and reject unrecognised fields or message versions where compatibility is not defined.</li><li>Make delivery at-least-once safe through message IDs, idempotency and deduplication.</li><li>Bound payload bytes, artifact sizes, log volume and message frequency.</li><li>Use artifact references instead of copying large source or evidence blobs between agents.</li><li>Treat all agent-generated content as untrusted input to the next task.</li><li>Record sender, recipient, timestamp, correlation, decision, denial and delivery outcome.</li><li>Never expose signing keys, user tokens or provider secrets to agents.</li><li>Support cancellation, deadline expiry and revocation while tasks are active.</li></ul>
        </>},
        {id:"communication-status",title:"Availability",body:<>
          <Note kind="warning" title="The full agent-to-agent protocol is a remaining implementation step">The current admission-inspection mission has one task and one tool. It does not establish a general agent-to-agent message bus, multi-agent handoff protocol or parallel orchestration layer. The schema above is the target contract to implement and test before advertising multi-agent collaboration as available.</Note>
        </>}
      ]
    },
    {
      slug:"agent-budgets",title:"Agent budgets and resource controls",summary:"Understand the per-task and mission ceilings that prevent unbounded agent work.",status:"preview",
      sections:[
        {id:"why-budget",title:"Why budgets exist",body:<>
          <p>Agents can make repeated tool requests, generate large outputs, wait on external services or attempt to expand a task. Every mission therefore needs a finite budget. Budgets are part of the execution contract, not merely dashboard metrics.</p>
        </>},
        {id:"budget-dimensions",title:"Budget dimensions",body:<>
          <DataTable headers={["Limit","What it constrains","Enforcement expectation"]} rows={[
            ["Inference requests and tokens","How often and how much model usage a task may consume.","Check before an inference call; deny when the configured ceiling is reached."],
            ["Tool calls","The number of attempted tool invocations, including denials.","Charge before side effects; count denied attempts as usage."],
            ["Parallel tasks","Maximum tasks active at the same time.","Scheduler must not exceed the mission ceiling."],
            ["Elapsed time","The task deadline or maximum duration.","Check before side effects and terminate work that exceeds the deadline."],
            ["CPU and memory","Compute consumed by the worker.","Requires runtime measurement and enforcement, not just a requested setting."],
            ["Disk","Temporary storage and workspace usage.","Enforce quota and account for cleanup."],
            ["Output and logs","Bytes returned or recorded.","Cap before storing or forwarding output."],
            ["Retries","Number of retry attempts.","Apply only to explicitly retryable failure classes."]
          ]}/>
        </>},
        {id:"effective-budget",title:"How ceilings should combine",body:<>
          <p>The current budget helper uses the more restrictive value per dimension when combining budget contracts. A task must not gain a larger allowance because a parent mission or a profile has a permissive setting. The orchestrator should reserve task budget from the mission total and reconcile actual usage when the task finishes.</p>
          <p>Budget denial is a first-class outcome. A task should return a controlled blocked or timed-out status rather than continue after the limit has been reached.</p>
        </>},
        {id:"current-budget",title:"What the current mission measures",body:<>
          <p>The admission-inspection runtime records usage and configured ceilings for tool calls, denials, output, logs, elapsed time and other available dimensions. The current local evidence explicitly reports CPU time, peak memory and disk as unavailable for this mission. It would be incorrect to present those values as measured enforcement.</p>
          <Note kind="warning" title="A configured ceiling is not proof of enforcement">Before production claims are made for CPU, memory or disk budgets, the execution runtime must measure and enforce those limits, preserve the measurements and test adversarial over-budget cases.</Note>
        </>},
        {id:"budget-acceptance",title:"Budget acceptance tests",body:<>
          <ul><li>Exhaust each budget dimension immediately before a side effect and confirm fail-closed denial.</li><li>Confirm denied tool attempts count towards the correct usage total.</li><li>Confirm two concurrent tasks cannot collectively exceed the mission ceiling.</li><li>Confirm retry attempts consume the retry budget and do not repeat non-idempotent effects.</li><li>Confirm deadlines propagate to child tasks and agent messages.</li><li>Confirm a lost worker does not release reserved resources until the reconciler establishes its state.</li><li>Confirm the final report distinguishes measured values from unavailable values.</li></ul>
        </>}
      ]
    },
    {
      slug:"decisions-intelligence",title:"Decision and intelligence",summary:"How Workflo presents findings, context and verification decisions for people to review.",status:"preview",
      sections:[
        {id:"decision-layer",title:"The decision layer",body:<>
          <p>The Workflo product includes a decision layer that helps teams interpret verification findings and decide what they mean for the next engineering action. It should make its inputs, assumptions, policy basis, confidence and unresolved questions visible rather than hide them behind a single unexplained status.</p>
          <p>A decision is not the same as a test result. It is a structured interpretation of the evidence under the applicable rules. Where required evidence is missing, a decision must be incomplete or not assessed rather than silently treated as a pass.</p>
        </>},
        {id:"intelligence",title:"The intelligence layer",body:<>
          <p>The intelligence layer helps people understand patterns and context across projects, runs, activity and evidence. Its purpose is to make the information useful to developers, QA and platform teams: what changed, what requires attention, where verification is incomplete and what evidence supports an explanation.</p>
          <p>Intelligence can inform a decision, but it must not rewrite the underlying execution record or manufacture evidence that was never collected.</p>
        </>},
        {id:"decision-evidence",title:"How decisions should be grounded",body:<>
          <StepList items={[
            {title:"Identify the evidence",detail:"Use the exact project, run, revision, policy and artifact references."},
            {title:"Check completeness",detail:"Mark required but missing evidence as missing; do not treat missing data as a positive result."},
            {title:"Separate fact from interpretation",detail:"Keep machine-observed results separate from an agent's explanation or recommendation."},
            {title:"Apply the decision rules",detail:"Use the declared policy and relevant thresholds; preserve the rule that triggered the outcome."},
            {title:"Present uncertainty",detail:"Show confidence, limitations and unanswered questions to the reviewer."},
            {title:"Keep the human accountable",detail:"Provide a reviewable recommendation, not an implicit release authorisation."}
          ]}/>
        </>},
        {id:"decision-boundary",title:"What the layer must not do",body:<>
          <ul><li>It must not turn an unexecuted run into a passing QA result.</li><li>It must not treat an admission inspection as application test coverage.</li><li>It must not claim a receipt is trusted when the signature, key provenance or evidence chain has not been verified.</li><li>It must not make production changes or release decisions outside an explicitly authorised workflow.</li><li>It must not conceal contradictions between agents or evidence sources.</li></ul>
        </>},
        {id:"decision-status",title:"Availability and current boundary",body:<>
          <Note kind="success" title="Product status">The <a href="https://github.com/Kshitij-Tripathi87/workflo/blob/5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb/docs/pilot/evidence/MISSION-RELIABILITY/REPORT.md">pinned local acceptance report</a> verifies deterministic admission inspection. Broader decision workflows have separate acceptance work. The 14 December mission-reliability evidence still keeps the overall release NO-GO because real application execution, strict isolation, trusted receipts and production operations are not yet qualified.</Note>
        </>}
      ]
    }
  ]
};
