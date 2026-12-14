import type { DocGroup } from "./types";
import { CodeBlock, DataTable, Note, StepList } from "./types";

export const extrasGroup: DocGroup = {
  title:"Policies, integrations and environments",
  description:"Verification rules, production scope, evidence APIs and delivery integrations.",
  items:[
    {
      slug:"environments",title:"Production and non-production environments",summary:"Understand how Workflo's assurance model applies before and after release.",status:"design",
      sections:[
        {id:"scope",title:"One assurance model across the lifecycle",body:<>
          <p>Workflo is intended to serve engineering work in both non-production and production environments. The same broad model applies in both: identify the target, declare the task, resolve policy, create a bounded environment, observe the work, verify the required outcomes and preserve evidence.</p>
          <p>The risk profile is not the same. A developer's local test and a production operational task should not inherit the same credentials, network access, resource ceilings or approval rules.</p>
        </>},
        {id:"non-production",title:"Non-production: development, CI, QA and staging",body:<>
          <p>Non-production includes local development, continuous integration, integration testing, QA, preview environments and staging. Typical Workflo workflows include sandbox creation, regression tests, security probes, contract verification, agent-assisted inspection and release qualification.</p>
          <p>Use synthetic or approved test data, scoped credentials and disposable environments. Development runtime profiles are useful for building Workflo and testing its components, but they are not automatically accepted for production execution of untrusted code.</p>
        </>},
        {id:"production",title:"Production: controlled work against live systems",body:<>
          <p>Production assurance is intended for bounded tasks against live services or their operational context. Examples include verifying an approved operational change, checking a deployment, inspecting a controlled runtime condition or collecting post-deployment evidence.</p>
          <p>Production tasks require explicit identity, least privilege, approved actions, narrow network and filesystem reach, time and resource limits, audit records, rollback planning and appropriate human approvals.</p>
          <p>Workflo is not intended to silently take over a customer's deployment authority. The customer's release system or authorised operator remains accountable for promotion and production changes unless a separately approved integration explicitly delegates a specific action.</p>
        </>},
        {id:"environment-policy",title:"Environment configuration must be explicit",body:<>
          <DataTable headers={["Dimension","Non-production example","Production requirement"]} rows={[
            ["Identity","Developer / CI project key with scoped permissions.","Named service identity or operator, short-lived credentials and least privilege."],
            ["Source","Pinned branch / commit in a test repository.","Approved release commit or signed artifact identity."],
            ["Data","Synthetic or masked fixtures.","Approved data access, minimal exposure and retention controls."],
            ["Network","Only required test dependencies.","Default deny with explicitly authorised destinations."],
            ["Runtime","Development namespace / Docker profile for local testing.","Accepted strict isolation profile and authorised runner."],
            ["Approvals","Developer or QA review.","Change approval and operational authority where required."],
            ["Evidence","Local test result and development record.","Trusted, complete evidence chain and accepted receipt verification."]
          ]}/>
        </>},
        {id:"readiness",title:"Current readiness boundary",body:<>
          <Note kind="warning" title="Product scope is broader than current release qualification">Workflo's intended product scope includes production and non-production. The 14 December 2026 release decision is still NO-GO. Real application execution on an authorised runner, Firecracker/KVM isolation, trusted receipts and production operational recovery remain open. Do not interpret intended production support as permission to use the current development runtime against untrusted production workloads.</Note>
        </>}
      ]
    },
    {
      slug:"policies",title:"Verification policies and environment controls",summary:"How Workflo defines what a task may do and what must be proven.",status:"design",
      sections:[
        {id:"policy-purpose",title:"What is a verification policy?",body:<>
          <p>A verification policy is an explicit set of rules that governs a task. It describes what the task may access, which tools and checks are allowed, what resource limits apply, what evidence must be captured and what must be verified before the run is considered complete.</p>
          <p>Policies should be versioned and reviewable. A user should be able to see which policy is pinned to a project or execution and how that policy affects the task.</p>
        </>},
        {id:"policy-dimensions",title:"Policy dimensions",body:<>
          <DataTable headers={["Dimension","Questions the policy answers"]} rows={[
            ["Identity and scope","Who can request the task? Which project and organisation may it access?"],
            ["Source","Which repository and exact revision may be examined?"],
            ["Tools and actions","Which commands, tools, test profiles or agent roles are allowed?"],
            ["Filesystem","Which paths can be read or modified, and which writes are temporary?"],
            ["Network","Is outbound traffic denied by default? Which endpoints are permitted?"],
            ["Resources","What are the CPU, memory, disk, timeout, output and retry ceilings?"],
            ["Evidence","Which outputs, events, logs and artifacts must be captured?"],
            ["Teardown","Which processes, mounts, sockets and temporary resources must be removed or checked?"],
            ["Approval","Which tasks require explicit human approval before dispatch or side effects?"]
          ]}/>
        </>},
        {id:"pin-policy",title:"Policy selection and pinning",body:<>
          <p>The project journey supports configuring and pinning a verification policy. Pinning binds the run to a reviewed policy version or digest rather than relying on a changing default. The policy identity should be carried into admission and evidence so reviewers can see which rule set applied.</p>
          <p>Changing a policy should be a deliberate, auditable operation. The UI should distinguish editing a draft policy from pinning it for future runs.</p>
        </>},
        {id:"policy-lifecycle",title:"Policy lifecycle",body:<>
          <StepList items={[
            {title:"Define",detail:"Write the desired access, runtime, resource, tool and evidence rules."},
            {title:"Review",detail:"Have the application, QA and security owners validate the policy against the intended workflow."},
            {title:"Pin",detail:"Select the approved version for the project or environment."},
            {title:"Admit",detail:"Bind the policy identity or digest to the run before provisioning."},
            {title:"Enforce",detail:"The orchestrator and runtime apply the policy before allowing task side effects."},
            {title:"Verify",detail:"Record enforcement observations, denials, teardown and evidence status."},
            {title:"Revise",detail:"Create a new version and record the change rather than rewriting the historical policy for an old run."}
          ]}/>
        </>},
        {id:"policy-enforcement",title:"Configuration is not enforcement",body:<>
          <p>A YAML file or dashboard toggle is not a security boundary by itself. The runner and runtime must apply the rule, detect if it could not be applied and fail closed when enforcement is required. A declared CPU limit is not proof that CPU was measured or capped. A default-deny setting is not proof that an outbound packet was blocked.</p>
          <Note kind="warning" title="What must be proven">Policy acceptance requires tests for both allowed and denied paths, evidence of the applied configuration and an independent check that the enforcement behaved as expected.</Note>
        </>}
      ]
    },
    {
      slug:"api-evidence",title:"Evidence, artifacts and audit API",summary:"Read the resources associated with a run and understand their security boundaries.",status:"reference",
      sections:[
        {id:"artifact-list",title:"List run artifacts",body:<>
          <p>The control plane exposes a project-scoped artifact listing route:</p>
          <CodeBlock title="GET /v1/runs/{run_id}/artifacts" code={"curl https://control.example.invalid/v1/runs/00000000-0000-0000-0000-000000000001/artifacts \\\n  -H \"X-API-Key: $WORKFLO_API_KEY\""}/>
          <p>The endpoint verifies that the run belongs to the project associated with the API key. A run ID is not a bearer credential.</p>
        </>},
        {id:"test-results",title:"Read structured test results",body:<>
          <CodeBlock title="GET /v1/runs/{run_id}/results" code={"curl https://control.example.invalid/v1/runs/00000000-0000-0000-0000-000000000001/results \\\n  -H \"X-API-Key: $WORKFLO_API_KEY\""}/>
          <p>Result objects may contain test node IDs, status, duration, markers, control labels, assertion text and error details. Treat captured assertion and error text as potentially sensitive.</p>
        </>},
        {id:"report-link",title:"Report route",body:<>
          <CodeBlock title="GET /v1/runs/{run_id}/report" code={"curl https://control.example.invalid/v1/runs/00000000-0000-0000-0000-000000000001/report \\\n  -H \"X-API-Key: $WORKFLO_API_KEY\""}/>
          <Note kind="warning" title="Current implementation note">The inspected handler returns a report-path placeholder. It is not confirmed as a durable, production object-storage download contract. Do not build a production report-download integration around that field until the storage and access behaviour is implemented and accepted.</Note>
        </>},
        {id:"audit",title:"Read audit events",body:<>
          <p><code>GET /v1/audit/events</code> reads the caller's project audit events and requires the <code>admin</code> scope. It accepts an optional action filter and a limit from 1 to 1000. The route is project-scoped and read-only.</p>
          <CodeBlock title="List recent audit events" code={"curl \"https://control.example.invalid/v1/audit/events?limit=100\" \\\n  -H \"X-API-Key: $WORKFLO_ADMIN_KEY\""}/>
        </>},
        {id:"org-ops",title:"Organisation export and deletion",body:<>
          <p>The organisation API includes user-token-protected export and deletion operations. They operate only on the caller's own organisation. Export returns organisation, project and run summary data without returning plaintext credentials. Deletion removes the organisation and associated project resources and records an erasure event.</p>
          <Note kind="warning" title="Destructive operation">Do not run organisation deletion against a shared or production organisation as a cleanup step. Use a dedicated disposable organisation for destructive testing and export required data first.</Note>
        </>},
        {id:"receipt-check",title:"Receipt verification",body:<>
          <p>The Python CLI has an offline verification command that accepts a receipt, public key and evidence directory. Obtain the public key from a trusted channel, compare its fingerprint and preserve the receipt and evidence bundle together.</p>
          <CodeBlock title="Offline verification" code={"workflo verify --receipt ./receipt.json --pubkey ./receipt-key.pub.pem --evidence ./evidence"}/>
          <p>Offline verification checks the supplied claims and evidence. It does not rerun the application, prove that the test suite was complete or establish that the signer key was held in a production-approved custody boundary.</p>
        </>}
      ]
    },
    {
      slug:"integrations",title:"Integrations and CI/CD",summary:"How Workflo fits into GitHub, engineering pipelines and existing developer tools.",status:"planned",
      sections:[
        {id:"integration-model",title:"Workflo complements your engineering stack",body:<>
          <p>Workflo is designed to add controlled execution and verification to the systems your team already uses. Source control remains responsible for versioning. CI/CD remains responsible for pipeline orchestration and promotion. Workflo adds a policy-governed task execution and the evidence associated with that task.</p>
          <div className="docs-flow"><div><b>01</b><strong>Repository / CI</strong><span>Select exact revision</span></div><i>→</i><div><b>02</b><strong>Workflo</strong><span>Admit, execute, verify</span></div><i>→</i><div><b>03</b><strong>Team workflow</strong><span>Review evidence</span></div></div>
        </>},
        {id:"github",title:"GitHub as the first source-control integration",body:<>
          <p>The active product boundary identifies the CLI-first workflow with GitHub as the first source-control integration. The target path binds an execution to a repository and exact commit, triggers declared checks in response to an engineering event and makes the evidence available to the people reviewing the change.</p>
          <p>The existence of legacy wrapper code or example workflows in the monorepo does not establish a supported, generally available GitHub App or pull-request bot. Those integrations need their own release and security acceptance.</p>
        </>},
        {id:"ci-pattern",title:"Recommended CI/CD pattern",body:<>
          <StepList items={[
            {title:"Checkout the exact revision",detail:"Use the commit SHA associated with the change under review."},
            {title:"Read a scoped Workflo credential",detail:"Obtain the API key from the CI secret store."},
            {title:"Submit with an idempotency key",detail:"Create one logical run request and reuse its key for retries."},
            {title:"Poll the run result",detail:"Distinguish queued / running / completed / failed from the QA result."},
            {title:"Preserve evidence",detail:"Archive the receipt and evidence references with the build artifacts where appropriate."},
            {title:"Apply release policy",detail:"Use the organisation's own release gate and human approval rules."}
          ]}/>
          <CodeBlock title="Illustrative pipeline logic (not a released GitHub Action)" code={"# Checkout the pinned commit in your CI system.\n# Read WORKFLO_API_KEY from the CI secret store.\n# POST /v1/runs with an Idempotency-Key.\n# Poll GET /v1/runs/{run_id}.\n# Preserve the receipt and evidence references.\n# Apply your own release policy to the recorded outcome."}/>
        </>},
        {id:"webhooks-sdks",title:"SDKs, webhooks and other providers",body:<>
          <p>A stable published TypeScript SDK, Python SDK, public webhook contract or general provider marketplace has not been confirmed in the inspected active Workflo Trust path. Use the versioned REST contract when evaluating the current integration surface. Do not depend on unpublished package names or undocumented event schemas.</p>
        </>},
        {id:"integration-status",title:"Integration availability",body:<>
          <DataTable headers={["Integration","Current status","Guidance"]} rows={[
            ["Python CLI","Source-based execution path","Use the CLI sandbox guide."],
            ["Go CLI","Development pilot","Authentication, doctor and dry-run only."],
            ["REST control plane","Versioned routes present in source","Use the specific API pages and environment contract."],
            ["GitHub automation","First intended source-control integration","Treat a public App / PR bot as planned until separately released."],
            ["CI/CD","Documented integration pattern","Validate API, runner and runtime before production use."],
            ["MCP","Planned","See MCP and external agent integrations."],
            ["Public SDKs / webhooks","Not confirmed as released","Do not assume stable contracts."]
          ]}/>
        </>}
      ]
    }
  ]
};
