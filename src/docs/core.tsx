import type { DocGroup } from "./types";
import { DataTable, Note, StepList, Tag } from "./types";

export const coreGroup: DocGroup = {
  title: "Start here",
  description: "Understand the product and the language used throughout the platform.",
  items: [
    {
      slug: "introduction", title: "Introduction", summary: "What Workflo is, who it serves and how to get started.", status: "reference",
      sections: [
        { id: "what-is-workflo", title: "What is Workflo?", body: <>
          <p>Workflo is an execution assurance and verification platform for software teams. It gives people and controlled automation a way to request work against an identified software revision, apply a verification policy, run the work in an appropriately bounded environment, collect the evidence and review what happened.</p>
          <p>Workflo is designed to serve application developers, QA engineers, verification teams, platform engineers, enterprise architects and security administrators. It is intended to sit alongside source control, CI/CD and release systems, not replace every tool a team already uses.</p>
          <p>The product brings together QA execution, sandboxing, autonomous task agents, budget controls, decision support, intelligence and evidence verification. Its central principle is that a report should be supported by inspectable evidence rather than accepted at face value.</p>
        </> },
        { id: "what-workflo-answers", title: "The questions Workflo helps answer", body: <>
          <DataTable headers={["Question","How Workflo addresses it"]} rows={[
            ["What did we ask to happen?","A request identifies the project, repository, revision, task and verification policy."],
            ["What was allowed to happen?","A policy and execution environment define permitted tools, resources and boundaries."],
            ["What actually happened?","Runs, agent activity, events, outputs and evidence are recorded against the execution."],
            ["Did the requested checks pass?","QA outcomes and verification decisions are presented separately from execution status."],
            ["Can the result be reviewed?","Evidence and receipts are retained for inspection and, where enabled, independent verification."]
          ]}/>
        </> },
        { id: "who-uses-workflo", title: "Who should use these docs?", body: <>
          <DataTable headers={["Audience","Primary questions","Start with"]} rows={[
            [<strong>Application developers</strong>,"How do I connect a repository, request a sandboxed run and get the result?","CLI quickstart, Web App and API"],
            [<strong>QA and verification engineers</strong>,"How are profiles, tests, policies, evidence and verification outcomes defined?","Execution lifecycle, Agents, Policies and Evidence"],
            [<strong>Platform / DevOps engineers</strong>,"How do dispatch, runners, environments, budgets and recovery work?","Architecture, Orchestrator and Operations"],
            [<strong>Enterprise architects</strong>,"How does Workflo fit our SDLC, tenancy and deployment model?","Platform architecture and Enterprise adoption"],
            [<strong>Security administrators</strong>,"How are permissions, isolation, secrets and auditability controlled?","Security, Sandboxing and Trust"]
          ]}/>
        </> },
        { id: "choose-path", title: "Choose your path", body: <>
          <div className="docs-path-grid">
            <a href="/docs/webapp-overview"><span>01 / BROWSER</span><strong>Use the shared Web App</strong><p>Set up a project, pin policy, admit commits and review deterministic inspection and evidence.</p></a>
            <a href="/docs/cli-overview"><span>02 / TERMINAL</span><strong>Use the Python CLI</strong><p>Install the usable CLI, create a development execution and inspect status and evidence.</p></a>
            <a href="/docs/desktop-overview"><span>03 / DESKTOP</span><strong>Use Workflo Desktop</strong><p>Install the Windows or macOS preview and verify local JSON/TOML manifests at a pinned commit.</p></a>
            <a href="/docs/pilot-plan"><span>04 / FIRST PILOT</span><strong>Run the QA pilot</strong><p>Prove one shared pass, failure and cancellation path across the Web App and Python CLI.</p></a>
            <a href="/docs/api-overview"><span>05 / INTEGRATION</span><strong>Integrate Workflo</strong><p>Connect systems through the control-plane API; review the planned MCP surface.</p></a>
          </div>
        </> },
        { id: "read-status", title: "How to read implementation status", body: <>
          <p>Workflo is being completed incrementally. A feature may exist in a development branch and have passing local evidence while still being unavailable as a generally released service. Each article therefore distinguishes current implementation from the target platform.</p>
          <ul className="docs-status-list">
            <li><Tag>Implemented</Tag> Present in the current working product and supported by the stated implementation evidence. This does not automatically mean production-qualified.</li>
            <li><Tag>Development preview</Tag> Implemented and testable in a controlled local or CI context, but still subject to release gates.</li>
            <li><Tag>Platform design</Tag> Describes the intended architecture or control model. Not a claim that every component is running.</li>
            <li><Tag>Planned</Tag> A future capability or integration that should not be relied on yet.</li>
            <li><Tag>Reference</Tag> Explanatory material or an API contract; refer to the implementation-status notes for availability.</li>
          </ul>
          <Note kind="warning" title="Release status as of 14 December 2026">The latest mission-reliability work is on draft PR #131 and is not merged. Its local acceptance evidence is valuable, but production remains NO-GO. Real customer application execution on an authorized runner, hard-crash recovery, Docker image startup, strict Firecracker/KVM isolation, trusted receipts and independent security review remain open.</Note>
        </> }
      ]
    },
    {
      slug: "plain-language", title: "Workflo in plain language", summary: "A non-technical explanation of runs, sandboxes, agents, decisions and proof.", status: "reference",
      sections: [
        { id: "problem", title: "The problem", body: <>
          <p>A software team asks a system to do something: test a change, inspect a repository, check a deployment or perform a bounded task. A green terminal line does not tell the whole story. The command may have checked the wrong version, skipped a required test or left temporary work behind.</p>
          <p>When the evidence is spread across tools, reviewers have to reconstruct the story themselves. Workflo is intended to make that story visible and reviewable.</p>
        </> },
        { id: "workflo-flow", title: "What Workflo does", body: <>
          <StepList items={[
            {title:"You describe the work",detail:"Choose the project, repository, exact revision and requested verification profile."},
            {title:"Workflo prepares a controlled space",detail:"A sandbox gives the task a bounded environment rather than unrestricted access to the host."},
            {title:"Agents and checks perform their assigned work",detail:"A deterministic or model-assisted agent may inspect evidence or perform a bounded task. QA checks and other tools run only when their capabilities are available and permitted."},
            {title:"The platform evaluates the outcome",detail:"Decision and intelligence surfaces help people understand the result. The platform keeps execution status, QA outcome and evidence trust distinct."},
            {title:"The team reviews the record",detail:"People inspect activity, budgets, reports, evidence and receipts before making a release decision."}
          ]}/>
        </> },
        { id: "example", title: "A simple example", body: <>
          <p>An engineer wants to verify a change to an API. They choose the project, pin the commit and select the applicable QA profile. Workflo creates the configured sandbox. The run performs the allowed checks, captures the output and presents the result for review. A reviewer can inspect which revision was used, which checks ran, what failed, what the agent inspected and what evidence exists.</p>
          <p>The reviewer still owns the release decision. Workflo makes the execution and evidence clearer; it does not turn a passing test into a guarantee that the application contains no defects.</p>
        </> },
        { id: "three-results", title: "Three results that must not be confused", body: <>
          <DataTable headers={["Result","Meaning"]} rows={[
            [<strong>Execution status</strong>,"Did the requested process start, run, stop or fail at the infrastructure level?"],
            [<strong>QA / decision outcome</strong>,"What did the declared checks and decision rules conclude about the software or task?"],
            [<strong>Evidence trust</strong>,"Can the record and the supplied evidence be validated against the expected integrity rules?"]
          ]}/>
          <Note title="An unsuccessful test can still produce valid evidence">A run may complete, a test may fail and the evidence record may still be valid. That is a useful outcome: it records the failure faithfully. A valid receipt is not the same thing as a positive QA verdict.</Note>
        </> }
      ]
    },
    {
      slug: "foundations", title: "Core concepts", summary: "A shared vocabulary for projects, runs, sandboxes, agents, policies and evidence.", status: "reference",
      sections: [
        { id:"project", title:"Project and organisation", body:<><p>An organisation groups the people and projects that share a business or engineering boundary. A project represents an application or related service and holds the relevant repository configuration, policy, credentials, access grants and run history.</p><p>Project membership is permission-based. A person should only see and act on project resources they are authorised to access.</p></> },
        { id:"revision", title:"Repository and revision", body:<><p>A repository is the source-code location. A revision is the exact version of that repository that Workflo is asked to inspect or execute. A full commit SHA is more reliable than a branch name because the branch can move after the request is submitted.</p><p>Whenever possible, pin work to the exact revision and preserve that identity in the run and evidence.</p></> },
        { id:"run", title:"Run, attempt and mission", body:<><p>A <strong>run</strong> is the top-level request to perform a defined task. An <strong>attempt</strong> is one execution attempt associated with that run. A <strong>mission</strong> is a bounded agent workflow associated with a run or a verification objective. A mission can contain one or more agent tasks, depending on the profile and orchestration capability.</p><p>The currently qualified admission-inspection mission uses one immutable profile and one task. It is not yet the complete multi-agent application QA workflow.</p></> },
        { id:"sandbox", title:"Sandbox and environment", body:<><p>A sandbox is a separate execution environment created for a task. It constrains what the task can read, write, start, access over the network and consume in CPU, memory, disk and time. A sandbox is a resource boundary; creating one is not the same as successfully running or verifying a customer's application inside it.</p></> },
        { id:"agent", title:"Agent and orchestrator", body:<><p>An agent is a worker assigned a narrow role and tool set, such as inspecting admission evidence or checking an application behaviour. The orchestrator coordinates the work: it selects a permitted profile, creates tasks, tracks dependencies, applies budgets, handles retries and cancellation, and combines outputs into a result.</p><p>Agent autonomy must be bounded by explicit identity, scope, policy and budgets.</p></> },
        { id:"policy", title:"Policy and budget", body:<><p>A policy defines what the work is allowed to do and what verification requirements apply. A budget defines finite limits for time, tool calls, output, retries, parallel work and other measurable resources. A policy is not enforced merely because it is written in a configuration file; the runtime and orchestrator must actually apply it.</p></> },
        { id:"evidence", title:"Evidence and receipt", body:<><p>Evidence is the material collected while a run or mission executes. A receipt is a structured record that binds selected claims to the execution identity and evidence digests. Where a trusted signature and verifier are available, the receipt can be independently checked.</p><p>Evidence produced by a development-only inspection agent must be labelled as such and must not be presented as proof of application execution, isolation or teardown.</p></> }
      ]
    },
    {
      slug: "lifecycle", title: "The Workflo lifecycle", summary: "From request and sandbox preparation to agent work, QA, decision and evidence review.", status: "reference",
      sections: [
        {id:"overview",title:"At a glance",body:<div className="docs-flow"><div><b>01</b><strong>Request</strong><span>Project + revision</span></div><i>→</i><div><b>02</b><strong>Admit</strong><span>Identity + policy</span></div><i>→</i><div><b>03</b><strong>Prepare</strong><span>Sandbox + budgets</span></div><i>→</i><div><b>04</b><strong>Work</strong><span>Agents + checks</span></div><i>→</i><div><b>05</b><strong>Verify</strong><span>Decision + evidence</span></div></div>},
        {id:"request",title:"1. Request",body:<><p>A user, CLI command or integration identifies the project, repository and revision, then supplies a task or check profile. A request should be specific enough that the same input can be reviewed later.</p></>},
        {id:"admission",title:"2. Admission and policy resolution",body:<><p>The control plane authenticates the caller, resolves project membership and applicable policy, checks the request shape and creates the run record. In production configuration, the API uses an idempotency key so that a network retry does not create duplicate work.</p><p>The admission inspection agent currently validates selected consistency claims about the admitted run. It does not execute the customer's application.</p></>},
        {id:"sandbox-preparation",title:"3. Sandbox preparation",body:<><p>The Python CLI has a development execution path. The shared Web App has a one-click sandbox provisioning path in the product preview, but end-to-end provisioning on an authorised runner and verified teardown remain acceptance gates. A sandbox request or created UI record must not be treated as proof that a real workload ran.</p></>},
        {id:"agent-work",title:"4. Agent and QA work",body:<><p>The orchestrator should dispatch only registered agents and tasks permitted by the profile. Each task receives a bounded request, the minimum required context and a narrow set of tools. QA checks and application probes are separate from metadata-only or admission-inspection missions.</p></>},
        {id:"verification",title:"5. Verification, decision and intelligence",body:<><p>Workflo brings together check results, policy observations, agent reports and available evidence. The admission inspector checks recorded run and policy consistency. Broader decision workflows have separate acceptance work. They should explain the grounds for a result and preserve uncertainty where required; they must not silently promote an unverified claim to a trusted fact.</p></>},
        {id:"record",title:"6. Evidence and review",body:<><p>The final view should let a developer or QA engineer trace the original request, selected revision, policy, sandbox, tasks, communications, budget usage, check outcomes and final evidence. If an execution or evidence step is missing, the record should say so explicitly.</p></>},
        {id:"release",title:"7. Human release decision",body:<><p>Workflo provides evidence and decision support. Release, deployment and production changes remain governed by the customer's own authorisation and release policy unless a separately approved integration explicitly delegates a bounded action.</p></>}
      ]
    },
    {
      slug:"status",title:"Availability and release status",summary:"A truthful summary of implemented journeys, development previews and remaining release gates.",status:"reference",updated:"14 December 2026",
      sections:[
        {id:"implemented",title:"Verified preview capabilities",body:<><ul><li>Shared Web App: sign-in, project permissions, invitations, pinned verification policy, commit admission, run history, deterministic inspection, activity and evidence review.</li><li>Shared Web App recovery: lost-response retry without duplicate mission creation and graceful application restart with session and record recovery.</li><li>Deterministic admission inspection: one immutable profile and one bounded task; it validates admission consistency rather than running customer application tests.</li><li>Decision and intelligence surfaces are implemented in the current working product; they remain distinct from application execution and evidence trust.</li><li>Python CLI: usable command-line path with clean install and dry-run tested at its pinned revision, plus development execution, status and evidence commands.</li><li>Desktop app: Windows x64 EXE and Apple silicon ARM64 DMG preview packages passed hosted install / mount and application smoke workflows; the local manifest verifier checks committed JSON/TOML files at a pinned commit.</li><li>Graceful restart and the local multi-role journey are covered by the mission reliability acceptance packet.</li></ul><Note kind="success" title="14 December Web App evidence">The <a href="https://github.com/Kshitij-Tripathi87/workflo/blob/5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb/docs/pilot/evidence/MISSION-RELIABILITY/REPORT.md">mission-reliability report</a> records 904 distinct automated tests and 14 browser checkpoints for the shared workspace journey. The <a href="https://github.com/Kshitij-Tripathi87/workflo/actions/runs/48949663122">desktop package workflow</a> passed Windows x64 and macOS ARM64 CI checks. These are preview / CI results, not production certification or clean owner-machine acceptance.</Note></>},
        {id:"preview",title:"Four usable preview surfaces",body:<><DataTable headers={["Surface","What is usable","Boundary"]} rows={[
            ["Desktop app","Installed Windows x64 / macOS ARM64 preview for local manifest verification.","Single-operator local checkout; not application QA. Owner acceptance and signing/notarization remain open."],
            ["Shared Web App","Team project setup through commit admission, deterministic inspection and evidence review.","One-click sandbox provisioning and actual application tests on an authorised runner remain unqualified."],
            ["Python CLI","Usable CLI with clean install, dry-run, development execution, status and evidence commands.","A full install-to-result run against a fixture application, including failure and cancellation, remains to be rehearsed."],
            ["Native Go CLI","Authentication, diagnostics and syntax-only dry-run.","It submits no run and creates no sandbox yet; parity is deferred."]
          ]}/>
          <p>The shared Web App reliability journey uses local PostgreSQL, Redis, the dashboard and Chromium. Twelve synthetic accounts across two organisations and five roles were covered. Graceful restart and browser checkpoints are recorded in the acceptance report.</p><p>The desktop build tested at <code>3c13c52bbd522547057baa08687fe03c02384edb</code> verifies committed JSON/TOML manifest syntax from a selected local checkout. It does not run the application. The desktop app is a separate local preview, not another client for the shared runner.</p><p>The current admission agent remains deterministic and metadata-focused. It does not checkout and test the customer's application. Some mission budget measurements such as CPU, memory and disk are unavailable in the local report.</p></>},
        {id:"open-gates",title:"Remaining pilot and production gates",body:<><ul><li>Prove one-click sandbox provisioning on the authorised runner and retain lifecycle, environment and teardown evidence.</li><li>Execute a real fixture application's existing tests on that runner and prove pass, controlled failure and cancellation.</li><li>Make the Web App and Python CLI read the same run, attempt, QA outcome and evidence references.</li><li>Complete hard-crash recovery between evidence-file publication and database commit, including orphaned-evidence reconciliation.</li><li>Build and boot the Docker image with migrations and real dependencies on an actual Docker host.</li><li>Complete independent security review and close outstanding identity, authorisation and database access findings.</li><li>Qualify Firecracker/KVM isolation, authenticated runner assignment, independent teardown and trusted receipt custody / verification.</li><li>Complete production ingress, load testing, operational recovery, backup/restore, alerts and rollback.</li><li>Desktop: clean-machine owner acceptance, Windows signing, macOS Developer ID signing/notarization and an approved GitHub Release.</li><li>Python CLI: rehearse one clean install-to-result fixture journey with a failed check and cancellation.</li><li>Native Go CLI: authenticated shared run submission, status, evidence, cancellation and later sandbox execution. This is deferred unless required by the first pilot.</li></ul><Note kind="warning" title="Current release decision: NO-GO">Application production QA remains NO-GO. Workflo PR #131 and desktop PR #125 remain draft and unmerged. The referenced Web App implementation commit is 5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb; desktop packages were built at 3c13c52bbd522547057baa08687fe03c02384edb. No merge, release or deployment is authorised by this evidence. Do not run customer production workloads on the development runtime.</Note></>},
        {id:"roadmap",title:"Recommended first pilot",body:<><p>Start the first application-QA pilot with the shared Web App and Python CLI. Implement one shared run against a pinned fixture build: provision the sandbox, execute the existing tests, and expose the same run and evidence in both clients. Prove pass, failure and cancellation. Complete desktop owner acceptance in parallel if an installable preview is needed. Defer Go CLI parity until the shared run contract is stable unless native distribution is a pilot requirement. See the <a href="/docs/pilot-plan">first QA pilot plan</a> for the acceptance sequence.</p></>}
      ]
    }
  ]
};
