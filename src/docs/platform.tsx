import type { DocGroup } from "./types";
import { CodeBlock, DataTable, Note, StepList } from "./types";

export const platformGroup: DocGroup = {
  title:"Web App, APIs and platform",
  description:"Browser workflows, integration contracts, sandboxing and enterprise operations.",
  items:[
    {
      slug:"webapp-overview",title:"Workflo Web App overview",summary:"The browser workspace for projects, policies, sandboxes, activity, decisions and evidence.",status:"preview",
      sections:[
        {id:"webapp-purpose",title:"The Web App and the marketing website are different",body:<>
          <p>The Workflo Web App is the authenticated product workspace. It connects people to projects, permissions, policies, sandboxes, runs, agent activity, decisions and evidence. It is a separate Next.js application in the Workflo repository.</p>
          <p>The public marketing website lives in the separate workflo-site repository. It introduces the product and provides public website journeys. It does not execute QA runs or manage customer sandboxes.</p>
        </>},
        {id:"webapp-workflow",title:"The browser product journey",body:<>
          <StepList items={[
            {title:"Sign in",detail:"An authorised user signs in to the Workflo workspace."},
            {title:"Create or open a project",detail:"The project groups the repository, policy, people and execution history."},
            {title:"Invite teammates and assign access",detail:"Project access is granted according to role and permission."},
            {title:"Configure and pin the verification policy",detail:"The project selects the policy and environment requirements that should govern the work."},
            {title:"Request a sandbox",detail:"Use the one-click provisioning path in the product preview. End-to-end allocation and teardown on an authorised runner are still awaiting acceptance."},
            {title:"Submit a run",detail:"Use Submit run as a Developer with project access and a pinned policy. Check the admission record and run state."},
            {title:"Submit the revision and inspect work",detail:"A user submits the commit and follows the run, agent inspection, activity, budget and evidence."},
            {title:"Review decisions and intelligence",detail:"Use the decision and intelligence surfaces to understand the findings and determine what requires attention."}
          ]}/>
        </>},
        {id:"webapp-current",title:"Current working product capabilities",body:<>
          <p>The 14 December local journey exercised sign-in, project creation, Developer invitation and access, verification policy pinning, Git commit submission, admission inspection, activity / budget / evidence inspection, retry after a lost response, graceful application restart, tamper rejection and access revocation.</p>
          <p>The <a href="https://github.com/Kshitij-Tripathi87/workflo/blob/5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb/docs/pilot/evidence/MISSION-RELIABILITY/REPORT.md">pinned local acceptance report</a> records 904 distinct automated tests and 14 browser checkpoints for the shared journey. It does not qualify real customer application execution or end-to-end sandbox provisioning on an authorised runner.</p>
          <DataTable headers={["Area","Current interpretation"]} rows={[
            ["Projects and access","Authenticated local journey exercised; role and project boundaries covered in focused tests."],
            ["Verification policy","Policy configuration and pinning exercised in the local workflow."],
            ["Sandbox creation","The Web App one-click provisioning path and Python CLI development execution path are available in preview; actual authorised-runner allocation, workload execution and teardown remain unqualified."],
            ["Runs and admission","Revision-pinned admission and the inspection mission are exercised; admission is not application QA."],
            ["Activity, budget and evidence","Inspection surfaces exercised; some physical resource measurements remain unavailable in the local mission report."],
            ["Decision and intelligence","Marked implemented in the current product. Review their inputs and evidence separately from application execution and trusted receipt status."],
            ["Production application execution","Not yet qualified on an authorised runner."]
          ]}/>
        </>},
        {id:"webapp-roles",title:"Who uses the Web App?",body:<>
          <DataTable headers={["Role","Typical use"]} rows={[
            ["Owner","Own the organisation and project setup, invite users and manage project-level controls."],
            ["Admin","Manage authorised project settings, credentials and access within the granted scope."],
            ["Lead","Coordinate engineering work and review project-level execution and verification."],
            ["Developer","Submit work, create or use sandboxes and inspect the results permitted to the project."],
            ["Reviewer","Inspect activity, budgets, decisions and evidence without being assumed to have execution privileges."]
          ]}/>
          <p>Exact permissions are determined by the active role and policy; the role labels alone should not be treated as a guarantee of a specific API scope.</p>
        </>},
        {id:"webapp-boundary",title:"What the browser cannot prove by itself",body:<>
          <p>A visible dashboard status does not prove the underlying guest ran the source, that the requested tests completed, or that teardown was independently verified. Review the run and evidence record. Treat missing, unavailable or unverified details as such.</p>
        </>}
      ]
    },
    {
      slug:"webapp-local",title:"Run the Workflo Web App locally",summary:"Start the authenticated dashboard and control plane using the retained local workspace launcher.",status:"preview",updated:"14 December 2026",
      sections:[
        {id:"local-warning",title:"Use the retained workspace launcher",body:<>
          <p>The latest local integration workflow uses a single launcher to start the dashboard and control plane with private local PostgreSQL, Redis and session state. This is not the same as starting the older voice-only development setup manually, and it is not a Docker deployment.</p>
          <Note kind="warning" title="Local development only">The workspace uses synthetic data, local credentials and loopback services. It is designed for development and reproducibility. Do not reuse the generated credentials or state directory for a shared or production environment.</Note>
        </>},
        {id:"local-requirements",title:"Prerequisites",body:<>
          <DataTable headers={["Requirement","Purpose"]} rows={[
            ["Private Linux x86_64 development machine","The retained workspace launcher is qualified on this local development profile."],
            ["Unprivileged user account","The launcher creates local state and services without running the full application as root."],
            ["Python 3.12 with venv","Runs the launcher and local service environment."],
            ["Node.js 24 and npm","Builds the Next.js dashboard."],
            ["OpenSSL 3","Creates and fingerprints the local HTTPS certificate."],
            ["Chromium and system libraries","Supports the authenticated browser journey and restart qualification."]
          ]}/>
        </>},
        {id:"local-create-env",title:"1. Create the local Python environment",body:<>
          <p>Check out the revision used in the <a href="https://github.com/Kshitij-Tripathi87/workflo/blob/5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb/docs/pilot/evidence/MISSION-RELIABILITY/REPORT.md">pinned local acceptance report</a>. Run the following commands from the Workflo repository root.</p>
          <CodeBlock title="Pin the tested revision" code={"git checkout --detach 5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb"}/>
          <p>Set up the launcher environment.</p>
          <CodeBlock title="Terminal — repository root" code={"python3.12 -m venv .venv\n.venv/bin/python -m pip install --only-binary=:all: -r scripts/requirements-local.txt\n.venv/bin/python -m playwright install chromium"}/>
          <p>If a compatible Chromium installation is already present, you can point the launcher to its absolute path using the CHROMIUM environment variable instead of installing the Playwright browser.</p>
        </>},
        {id:"local-build-dashboard",title:"2. Build the dashboard",body:<>
          <CodeBlock title="Terminal — repository root" code={"cd apps/dashboard\nnpm ci\nNEXT_TELEMETRY_DISABLED=1 npm run build\ncd ../.."}/>
          <p>The launcher expects a built dashboard. Rebuild it after changing dashboard source. Review generated changes such as next-env.d.ts or tsconfig.json before committing.</p>
        </>},
        {id:"local-start",title:"3. Start the shared workspace",body:<>
          <CodeBlock title="Terminal — repository root" code={".venv/bin/python scripts/local_workflo.py"}/>
          <p>Wait for the HTTPS readiness message and the private owner-account file path. The launcher starts its local PostgreSQL, Redis, API and dashboard services on loopback.</p>
          <DataTable headers={["Loopback port","Service","Role"]} rows={[
            ["55472","Private PostgreSQL","Control and session databases; schema owner applies migrations, while API/dashboard use restricted roles."],
            ["56372","Redis","Password-protected local cache and shared quota state."],
            ["8247","Control plane over HTTPS","FastAPI API with production-style startup guards for this local profile."],
            ["3247","Dashboard HTTPS ingress","Next.js app with session preflight and the local browser origin."]
          ]}/>
        </>},
        {id:"local-sign-in",title:"4. Sign in to the dashboard",body:<>
          <ol><li>Open <code>https://127.0.0.1:3247</code> in a local browser.</li><li>The development certificate is self-signed and generated for this launch. Check its SHA-256 fingerprint against the certificate generated in the private local state directory before accepting a browser exception.</li><li>Open the generated owner.json file privately and use its email and password in the sign-in screen.</li><li>Confirm that the displayed project UUID matches the project_id in the private account file.</li><li>Keep owner.json, generated passwords, keys, logs and the private local state directory out of Git, screenshots and support messages.</li></ol>
          <Note kind="warning" title="Never publish local credentials">The generated owner account file contains secrets. Do not copy it into the repository, upload it to a ticket, or paste it into a chat.</Note>
        </>},
        {id:"local-exercise",title:"5. Exercise a project and admission inspection",body:<>
          <p>With the launcher still running, open a second terminal on the same machine and run the retained local journey from the repository root.</p>
          <CodeBlock title="Terminal 2 — repository root" code={".venv/bin/python -u scripts/local_journey.py"}/>
          <p>The development journey provisions synthetic accounts, a project and a pinned test policy, then submits a revision-pinned run and checks the admission inspection flow. It is designed for a disposable local profile and does not enrol a runner or run the customer's tests.</p>
          <p>The manual admission inspection path is also available from the run page using the admission record export and the local inspection agent. Treat this as a development consistency check on unsigned data, not a trusted execution attestation.</p>
        </>},
        {id:"local-mission-restart",title:"6. Exercise retries and graceful restart",body:<>
          <p>Stop your own launcher before starting the restart journey. The retained local tests start the isolated test cluster and browser flow themselves.</p>
          <CodeBlock title="Terminal — repository root" code={"source .venv/bin/activate\nbash scripts/local_mission_tests.sh\npython -u scripts/local_restart_journey.py"}/>
          <p>The browser journey checks a lost-response retry, preserves the idempotency key during the mounted retry flow, restarts PostgreSQL, Redis, the API, dashboard and Chromium, then compares run, mission and activity responses before and after the graceful restart.</p>
        </>},
        {id:"local-stop-recovery",title:"7. Stop and recover",body:<>
          <p>Stop the main launcher with Ctrl+C and wait for shutdown before starting a second instance. Generated state lives in the private local Workflo state directory under the user's home directory. Preserve it when you need to reuse the same development profile.</p>
          <ul><li>If a port or lock is occupied, resolve the specific conflict rather than terminating unrelated processes.</li><li>If the dashboard is stale, rebuild it before startup.</li><li>If the local cluster or generated credentials are missing, restore a matching private backup or create a new isolated profile; do not delete existing volumes or rotate keys casually.</li><li>Respect the configured login rate limit. Do not clear Redis to bypass it.</li></ul>
        </>},
        {id:"local-limits",title:"What this local setup does not qualify",body:<>
          <p>The local journey does not qualify external ingress, Docker image startup, hard-crash recovery, production capacity, real guest execution, Firecracker/KVM isolation, independent teardown, trusted receipt custody or production disaster recovery. Those are separate release gates.</p>
        </>}
      ]
    },
    {
      slug:"sandbox-web",title:"Web App sandbox provisioning",summary:"The one-click sandbox entry point and the end-to-end provisioning evidence still required.",status:"preview",
      sections:[
        {id:"sandbox-web-purpose",title:"One-click sandbox provisioning",body:<>
          <p>The shared Web App has a one-click sandbox provisioning path in the current product preview. The 14 December mission-reliability report verifies commit admission and deterministic inspection, but does not record a complete authorised-runner sandbox provisioning journey. The provisioning control is therefore not counted as end-to-end qualified yet.</p>
          <p>Acceptance must prove that the selected project, commit and pinned policy create a real sandbox on the authorised runner, attach the sandbox to the same run, record its assigned runtime and resources, and verify teardown. A button click or sandbox record alone is not sufficient proof.</p>
        </>},
        {id:"sandbox-web-steps",title:"Required provisioning acceptance",body:<>
          <StepList items={[
            {title:"Open the project",detail:"Sign in and choose the project that owns the repository and policy."},
            {title:"Review the pinned source and policy",detail:"Confirm the exact commit SHA, policy version/digest and requested test profile."},
            {title:"Request sandbox provisioning",detail:"Use the one-click Web App action and confirm the request is accepted by the control plane."},
            {title:"Verify actual allocation",detail:"Record the sandbox ID, authorised runner identity, runtime image, guest state and enforced resource/network configuration."},
            {title:"Attach execution to the sandbox",detail:"Run the fixture application's existing tests in that sandbox and bind output, status and artifact digests to the shared run."},
            {title:"Verify teardown",detail:"Cancel or complete the task, then independently inspect host/guest teardown evidence before finalising the receipt."}
          ]}/>
        </>},
        {id:"sandbox-web-controls",title:"Controls the UI should make visible",body:<>
          <DataTable headers={["Control","Why it matters"]} rows={[
            ["Project and repository","Prevents accidental creation in the wrong project or against the wrong source."],
            ["Commit / revision","Makes the execution target reproducible."],
            ["Policy version and digest","Shows which requirements govern the sandbox."],
            ["Runtime / image / pool","Makes the execution boundary reviewable."],
            ["CPU, memory, timeout and storage","Shows the intended resource ceilings."],
            ["Network and filesystem permissions","Makes the permitted access visible before creation."],
            ["Owner and audit identity","Records who requested the resource."],
            ["Lifecycle and teardown state","Makes resource cleanup and failure visible."]
          ]}/>
        </>},
        {id:"sandbox-web-limits",title:"Sandbox creation is not proof of execution",body:<>
          <Note kind="warning" title="A provisioned sandbox is not a qualified production runner">Production use requires the authorised runner, approved Firecracker/KVM isolation, verified network and resource enforcement, independent teardown and trusted receipt acceptance. Those production gates remain open.</Note>
          <p>Do not infer that a customer application has been executed merely because the UI shows a sandbox as created or ready. Inspect the associated run and its evidence.</p>
        </>}
      ]
    },
    {
      slug:"voice-workspace",title:"Voice and text QA workspace",summary:"How the current turn-based assistant turns a spoken or written request into a reviewed run.",status:"preview",
      sections:[
        {id:"voice-flow",title:"How the workspace works",body:<>
          <p>The current dashboard voice path is turn-based. A user types or records a short QA request. Speech recognition converts audio to text. Workflo resolves the text into a typed request preview that the user can edit and confirm before run submission.</p>
          <StepList items={[
            {title:"Speak or type","detail":"Capture the request without giving the speech provider permission to execute it."},
            {title:"Transcribe and resolve","detail":"Workflo converts the request into a bounded preview with repository, revision and selected QA profiles."},
            {title:"Review the preview","detail":"The user corrects the transcript and confirms the task, source and profile."},
            {title:"Start the run","detail":"Only after the explicit confirmation does the dashboard call the existing run API."},
            {title:"Inspect and respond","detail":"The UI polls the run status and can use text-to-speech for a spoken response."}
          ]}/>
        </>},
        {id:"voice-providers",title:"Speech providers",body:<>
          <DataTable headers={["Provider","Speech recognition","Speech output","Additional configuration"]} rows={[
            ["Sarvam","Saaras v4","Bulbul v4 Flash","API key; optional speaker ID."],
            ["Fish Audio","transcribe-1-pro","s2.1-pro-free","TTS requires a voice reference ID."],
            ["ElevenLabs","Scribe v3","eleven_flash_v2_5","TTS requires a voice ID."]
          ]}/>
          <p>Speech recognition and speech synthesis are selected independently. Provider readiness endpoints return metadata and never return API keys.</p>
        </>},
        {id:"voice-security",title:"Credential and execution boundaries",body:<>
          <ul><li>Keep provider API keys on the server; never place them in browser-visible NEXT_PUBLIC variables.</li><li>Project-level provider keys require an organisation-linked project, admin permission and enabled encryption.</li><li>Voice input or a transcript must never start a run without a separate confirmation.</li><li>The provider handles speech conversion; Workflo retains task resolution, authentication, policy and execution authority.</li></ul>
          <p>The current resolver is deliberately limited to bounded QA run requests. It is not a general shell-command agent or a claim that a full real-time multi-agent voice path is complete.</p>
        </>}
      ]
    },
    {
      slug:"api-overview",title:"Workflo API overview",summary:"The REST boundary between the CLI, browser application, automation and control plane.",status:"reference",
      sections:[
        {id:"api-boundary",title:"Which API is this?",body:<>
          <p>This guide describes the Workflo Trust control-plane API in apps/control-plane. It is not the marketing website's Cloudflare Pages lead-capture API and it is not the older Cortex Autopilot data-impact API.</p>
          <p>The control plane authenticates users and project clients, enforces project boundaries, admits runs, coordinates dispatch, records audit events and exposes status and evidence resources.</p>
        </>},
        {id:"api-base",title:"Base paths",body:<>
          <p>The versioned application API is mounted under <code>/v1</code>. The application also exposes root-level OAuth compatibility paths under <code>/oauth</code> for supported device clients. Use the HTTPS origin for the environment you have been provisioned.</p>
          <CodeBlock title="Set the API origin" code={"export WORKFLO_API_BASE_URL=https://control.example.invalid"}/>
        </>},
        {id:"api-auth",title:"Request authentication",body:<>
          <DataTable headers={["Header","Used for"]} rows={[
            ["X-API-Key","Project API-key access for run and automation routes."],
            ["Authorization: Bearer","User-token access for identity-bound operations such as organisation export / delete and signing-key provisioning."],
            ["Idempotency-Key","Stable identity for one logical run submission and its network retries."],
            ["X-Request-ID","Request correlation identifier; the control plane echoes it in the response."]
          ]}/>
        </>},
        {id:"api-version",title:"Versioning and compatibility",body:<>
          <p>The repository documents the versioned request and response models in packages/workflo-schema. Compatible optional additions can be made without changing the major wire version. A change to a field name, type, requiredness or removal needs an explicit versioning and migration decision.</p>
          <p>Some internal worker callback and compatibility routes exist alongside the frozen API. Their presence in source does not make them stable public contracts. Integrators should build against the versioned routes documented here.</p>
        </>}
      ]
    },
    {
      slug:"api-runs",title:"Runs API",summary:"Submit a revision-bound run, poll status and make retries safe.",status:"reference",
      sections:[
        {id:"create-run",title:"Create a run",body:<>
          <p><code>POST /v1/runs</code> admits a run request. A successful response contains a run identifier and an initial lifecycle status. The worker performs the execution asynchronously.</p>
          <CodeBlock title="Request" language="http" code={"POST /v1/runs HTTP/1.1\nHost: <control-plane-host>\nX-API-Key: $WORKFLO_API_KEY\nIdempotency-Key: app-change-<unique-id>\nContent-Type: application/json\n\n{\n  \"repo_url\": \"https://github.com/example/service.git\",\n  \"probe_groups\": [\"test\", \"security\"],\n  \"commit_sha\": \"0123456789abcdef0123456789abcdef01234567\",\n  \"config\": {\n    \"timeout_seconds\": 300,\n    \"memory_mb\": 2048,\n    \"cpu_cores\": 2.0\n  }\n}"}/>
          <CodeBlock title="Response shape" language="json" code={"{\n  \"run_id\": \"<run-id>\",\n  \"status\": \"queued\",\n  \"created_at\": \"<timestamp>\",\n  \"receipt\": null,\n  \"error\": null\n}"}/>
          <p>The identifiers and timestamp above are placeholders, not real Workflo output.</p>
        </>},
        {id:"run-fields",title:"Request fields",body:<>
          <DataTable headers={["Field","Type","Description"]} rows={[
            ["repo_url","string","Git repository URL to check out."],
            ["probe_groups","array of strings","One or more test / probe groups allowed by the worker profile."],
            ["commit_sha","string","Optional source revision. Prefer the full commit SHA."],
            ["start_command","string","Required when the web probe group is selected."],
            ["port","integer","Required when the web probe group is selected; valid ports are 1 through 65535."],
            ["config.timeout_seconds","integer","Optional timeout override, documented range 10–3600."],
            ["config.memory_mb","integer","Optional memory limit, documented range 256–16384 MB."],
            ["config.cpu_cores","number","Optional CPU limit, documented range 0.5–8.0."]
          ]}/>
          <p>The schema names probe groups including <code>test</code>, <code>deep-test</code>, <code>aggressive-test</code>, <code>web</code> and <code>security</code>. Actual availability depends on the deployed worker images, policies and runtime profile.</p>
        </>},
        {id:"run-status",title:"Read run status",body:<>
          <CodeBlock title="Poll the run" code={"curl https://control.example.invalid/v1/runs/00000000-0000-0000-0000-000000000001 \\\n  -H \"X-API-Key: $WORKFLO_API_KEY\""}/>
          <DataTable headers={["Status","Meaning"]} rows={[
            ["queued","The request was admitted and is waiting for dispatch."],
            ["running","A worker is executing the request."],
            ["completed","The run reached a completed lifecycle state; inspect receipt and QA results separately."],
            ["failed","The run failed at the infrastructure or execution level; inspect the error and available evidence."]
          ]}/>
        </>},
        {id:"run-idempotency",title:"Idempotency and retries",body:<>
          <p>Clients should generate one idempotency key per logical run submission and reuse that exact key if the same request must be retried after a timeout or lost response. The control plane associates the key with the project and request digest. Reusing the key for a different request should be rejected as a conflict.</p>
          <p>Use a new key for a genuinely new execution. Never create a new key just because the browser did not receive the first response.</p>
        </>},
        {id:"run-separation",title:"Run status is not a QA verdict",body:<>
          <p>The current API's lifecycle state is deliberately coarse. A completed run can contain failing tests. A run can fail before producing a receipt. The dashboard and integrations should read the QA outcome and evidence rather than map completed directly to release-approved.</p>
        </>}
      ]
    },
    {
      slug:"api-auth",title:"Authentication and access",summary:"Project API keys, OAuth device login, role permissions and credential safety.",status:"reference",
      sections:[
        {id:"auth-methods",title:"Choose the correct credential",body:<>
          <DataTable headers={["Credential","Best for","Handling"]} rows={[
            ["Project API key","CI jobs and service-to-service automation.","Store in a server or CI secret manager; restrict scopes and project."],
            ["OAuth device flow","A human-operated CLI on a device without a convenient login form.","User approves the device in a browser; CLI stores refresh credential in OS vault."],
            ["Browser session","Interactive Web App use.","Keep session material in the application's approved secure session mechanism."]
          ]}/>
        </>},
        {id:"api-key",title:"Project API keys",body:<>
          <p>Project API keys authenticate automation through the <code>X-API-Key</code> header. A key is associated with a project and a set of scopes. Give each CI job only the permissions required by that job.</p>
          <CodeBlock title="Authenticated request" code={"curl https://control.example.invalid/v1/runs \\\n  -H \"X-API-Key: $WORKFLO_API_KEY\" \\\n  -H \"Content-Type: application/json\""}/>
          <p>The raw key is returned only at creation time. The inspected control-plane implementation disables the key-creation endpoint in production; production bootstrap is an operator-controlled operation.</p>
        </>},
        {id:"device-flow",title:"OAuth device authorisation",body:<>
          <StepList items={[
            {title:"Request a device code",detail:"The CLI identifies the Workflo client and requests the allowed scopes."},
            {title:"Approve in a browser",detail:"The user signs in to the control plane and approves or denies the device."},
            {title:"Poll for approval",detail:"The CLI handles authorization_pending and slow_down responses and uses the returned polling interval."},
            {title:"Receive and store tokens",detail:"The approved device exchanges its code for an access token and refresh token."},
            {title:"Refresh or revoke",detail:"The client rotates refresh credentials when needed and revokes the session on logout."}
          ]}/>
          <p>The Go pilot uses OS credential storage and no plaintext fallback. The server remains the authority on whether a local credential is still valid.</p>
        </>},
        {id:"auth-errors",title:"Common authentication errors",body:<>
          <DataTable headers={["Error","Meaning","Response"]} rows={[
            ["401","Credential is missing, invalid or expired.","Check the configured origin and credential; authenticate again if necessary."],
            ["403","The identity lacks the required permission or scope.","Request only the missing permission from the project administrator."],
            ["authorization_pending","The user has not approved the device.","Complete the browser approval."],
            ["slow_down","The client is polling too quickly.","Increase the polling interval."],
            ["expired_token","The device code expired.","Start a new device flow."],
            ["invalid_grant","A device or refresh credential is invalid, reused, expired or revoked.","Start a new login flow; do not retry indefinitely."]
          ]}/>
        </>},
        {id:"auth-safety",title:"Credential safety",body:<>
          <ul><li>Never commit API keys, access tokens, refresh tokens or signing private keys.</li><li>Never expose secrets in NEXT_PUBLIC environment variables or the browser bundle.</li><li>Use separate credentials and keys for development, staging and production.</li><li>Rotate credentials when a user, device or CI runner is retired.</li><li>Do not put credentials in screenshots, issue comments or support logs.</li></ul>
        </>}
      ]
    },
    {
      slug:"mcp",title:"MCP and external agent integrations",summary:"The planned Model Context Protocol surface and the safeguards it must enforce.",status:"planned",
      sections:[
        {id:"mcp-plain",title:"What MCP means",body:<>
          <p>Model Context Protocol (MCP) is a standard way for an AI application to discover and call tools exposed by another service. An MCP server could let compatible assistants request Workflo previews, inspect a run or read permitted evidence through a common tool interface.</p>
        </>},
        {id:"mcp-purpose",title:"Why Workflo should expose MCP",body:<>
          <p>Developers increasingly work with coding agents and assistant applications. A Workflo MCP integration would let those clients interact with the verification platform without each client implementing a separate custom connector.</p>
          <p>The integration must preserve the same Workflo project, policy, identity, approval, execution and evidence controls as the CLI and REST API. MCP should not become a side door around the orchestrator.</p>
        </>},
        {id:"mcp-tools",title:"Proposed tool families",body:<>
          <DataTable headers={["Tool family","Purpose","Required boundary"]} rows={[
            ["Project and policy discovery","Read permitted project metadata and policy versions.","Authenticated, tenant-scoped and read-only."],
            ["Sandbox preview","Validate the requested environment and profile.","No resource creation or execution."],
            ["Sandbox creation","Request a new sandbox in an authorised project.","Requires appropriate project permission and a bounded configuration."],
            ["Run preview and submission","Preview or submit a revision-pinned run.","Separate preview from side-effecting submission; require idempotency."],
            ["Mission status","Read the status of a permitted mission.","Project scoped; no access to another tenant."],
            ["Evidence inspection","Read available evidence metadata and approved artifacts.","Redaction, size limits and access checks."],
            ["Receipt verification","Verify a supplied receipt and evidence.","Report integrity separately from QA outcome."]
          ]}/>
        </>},
        {id:"mcp-safety",title:"Security requirements",body:<>
          <ul><li>Authenticate the MCP client and map it to a Workflo user, organisation and project.</li><li>Expose narrow tools instead of arbitrary shell execution or unrestricted network access.</li><li>Require explicit confirmation before tool calls that create, submit, cancel or modify work.</li><li>Apply the caller's Workflo scopes and project grants to each tool request.</li><li>Record tool invocation identity, correlation ID, action, resource, result and denial.</li><li>Do not expose refresh tokens, provider keys, signing keys or hidden runner credentials.</li><li>Keep preview, sandbox creation, execution and receipt verification as distinct operations.</li></ul>
        </>},
        {id:"mcp-availability",title:"Availability",body:<>
          <Note kind="warning" title="Planned integration">No released customer-facing Workflo MCP server or stable public tool schema has been confirmed in the inspected active product path. Older DataHub MCP material belongs to an adjacent product lineage and should not be presented as a Workflo integration.</Note>
        </>}
      ]
    },
    {
      slug:"security",title:"Security and privacy",summary:"Identity, tenant isolation, credentials, execution boundaries and evidence integrity.",status:"reference",
      sections:[
        {id:"security-model",title:"Security model",body:<>
          <p>Workflo's security model combines authenticated identities, project boundaries, least-privilege credentials, policy-controlled execution, evidence handling, resource limits and operational recovery. No one control guarantees absolute security. The system must fail closed when an essential security requirement cannot be applied.</p>
        </>},
        {id:"tenancy",title:"Identity and tenancy",body:<>
          <p>The control plane supports project API-key access and user Bearer-token access. Run and artifact reads must verify that the referenced resource belongs to the caller's project. Organisation-level export and deletion operations must verify the caller's organisation. Resource IDs are identifiers, not authorisation credentials.</p>
          <p>The 14 December mission-reliability tests exercised synthetic accounts in two organisations across Owner, Admin, Lead, Reviewer and Developer roles. Those tests are valuable local evidence, not an independent production access-control certification.</p>
        </>},
        {id:"secrets",title:"Secrets and key material",body:<>
          <ul><li>Store API credentials in approved secret management systems.</li><li>Keep provider keys on the server and encrypt project-level credentials using the approved key-management mechanism.</li><li>Keep signing private keys separate from application source and ordinary worker containers.</li><li>Use OS vault storage for the native Go CLI refresh credentials.</li><li>Never return raw secrets from status or health endpoints.</li></ul>
        </>},
        {id:"source-and-outputs",title:"Source, output and evidence data",body:<>
          <p>Source code, test output, assertion messages, logs, artifacts and agent content can contain confidential information. Restrict data to the project and mission that need it. Apply retention and redaction deliberately. Ephemeral compute does not, by itself, prove that no data was retained elsewhere.</p>
          <p>The current local admission evidence is classified DEVELOPMENT_ONLY. Do not treat an unsigned development evidence file as a production trust artifact.</p>
        </>},
        {id:"security-claims",title:"Security claims and limitations",body:<>
          <Note kind="warning" title="No blanket privacy or compliance claim">The Workflo release candidate has not completed independent security review, production isolation acceptance or real-model / hosted privacy acceptance. Do not claim a certification, zero-retention guarantee or production-grade isolation until the exact claim is supported by reviewed implementation and release evidence.</Note>
          <p>Report security concerns through the published security contact once that channel is operational. Do not send credentials, customer source or exploitable vulnerability details through a public contact form.</p>
        </>}
      ]
    },
    {
      slug:"enterprise",title:"Enterprise adoption guide",summary:"A practical way for architecture, QA and security teams to evaluate Workflo safely.",status:"design",
      sections:[
        {id:"evaluate",title:"Start with one bounded workflow",body:<>
          <p>Choose one repository and one engineering workflow where the team needs better execution evidence. Define the exact source revision, test profiles, policy, identity, sandbox requirements, expected outputs and reviewer. Do not begin by connecting every system in the organisation.</p>
        </>},
        {id:"pilot",title:"Pilot preparation",body:<>
          <StepList items={[
            {title:"Choose the service owner",detail:"Identify the engineering team and QA owner responsible for the selected workflow."},
            {title:"Select a representative project",detail:"Use a repository and dataset that can be exercised with synthetic or approved test data."},
            {title:"Agree the policy",detail:"Define network access, filesystem access, tools, resource ceilings and evidence requirements."},
            {title:"Confirm the runtime boundary",detail:"Use only a development profile for development evaluation; production untrusted execution requires accepted Firecracker/KVM."},
            {title:"Identify access roles",detail:"Specify Owner, Admin, Lead, Developer and Reviewer responsibilities and test membership revocation."},
            {title:"Define acceptance",detail:"Agree what constitutes a completed run, passing checks, verified evidence, successful teardown and an actionable failure."}
          ]}/>
        </>},
        {id:"rollout",title:"Non-production rollout",body:<>
          <p>Use local development, CI or a dedicated staging environment with synthetic data, scoped keys and no production credentials. Exercise run admission, retries, access revocation, evidence reads, graceful restarts and operator recovery before expanding the pilot.</p>
        </>},
        {id:"production",title:"Production rollout gates",body:<>
          <p>Production use requires a qualified runtime, authorised runner infrastructure, strict identity and network policy enforcement, trusted signer and verifier, external ingress controls, monitored recovery and independent review. Each gate must have a named owner and evidence tied to the exact release commit.</p>
        </>},
        {id:"governance",title:"Governance checklist",body:<>
          <ul><li>Who can request a run, create a sandbox, change a policy and review evidence?</li><li>Which projects and organisations can each credential access?</li><li>What source, output, logs and evidence are retained, and for how long?</li><li>How are keys rotated, revoked, recovered and audited?</li><li>What happens when a runner disconnects, a mission stalls or the application crashes?</li><li>Who can approve a production release, and which Workflo outputs inform that decision?</li><li>What independent evidence is required before a release moves from NO-GO to GO?</li></ul>
        </>}
      ]
    },
    {
      slug:"operations",title:"Deployment and operations",summary:"Understand the services and operational gates required to run Workflo outside a laptop.",status:"design",
      sections:[
        {id:"deployment-model",title:"Deployment model",body:<>
          <p>The Workflo platform separates client surfaces, the control plane and the execution plane. The browser and CLI communicate with the control plane. The control plane coordinates identity, projects, policies, admission, dispatch and audit. Runners and workers perform the authorised execution and produce evidence.</p>
        </>},
        {id:"dependencies",title:"Core operational dependencies",body:<>
          <DataTable headers={["Dependency","Responsibility"]} rows={[
            ["PostgreSQL","Durable identity, project, policy, run, attempt, mission and event records."],
            ["Redis / queue services","Shared quotas, dispatch coordination and other configured runtime functions."],
            ["Dashboard","Browser interface served separately from the control plane."],
            ["Control plane","Authenticated API, run admission, dispatch coordination and evidence metadata."],
            ["Runner / worker","Claims authorised tasks and executes inside the permitted runtime."],
            ["Sandbox runtime","Applies filesystem, process, network and resource boundaries."],
            ["Evidence storage","Stores bounded artifacts and the metadata / digests that identify them."],
            ["Signing and verification","Provides trusted receipt key custody, signing and independent verification."]
          ]}/>
        </>},
        {id:"docker",title:"Docker image startup",body:<>
          <p>The latest production-closure report identifies actual Docker image build, migration and startup as an open P0. The local launcher used for the 14 December qualification does not use Docker; it uses private local PostgreSQL and Redis processes. A passing local launcher check is not evidence that the production API image builds and boots.</p>
        </>},
        {id:"recovery",title:"Hard-crash recovery and orphan evidence",body:<>
          <p>The current local mission path publishes a complete private evidence file using atomic rename and then commits the database record. This prevents readers from observing a partially written file. It does not create one atomic transaction across the filesystem and PostgreSQL. A hard process crash between those operations may leave an orphan evidence file.</p>
          <p>The production implementation must reconcile orphaned files, verify ownership and digests, avoid publishing uncommitted artifacts as verified evidence and prove recovery after abrupt process death.</p>
        </>},
        {id:"monitoring",title:"Observability and incident response",body:<>
          <p>Operators need correlated request IDs, run and mission state, worker lease information, budget usage, queue depth, artifact publication state and teardown results. Alerts should distinguish a test failure from a worker outage, policy denial, evidence failure or signing failure.</p>
          <p>Incident response should include key revocation, runner quarantine, evidence preservation, rollback and a documented customer communication path.</p>
        </>},
        {id:"recovery-targets",title:"Backups, restore and rollback",body:<>
          <p>Production operations need off-host backups, point-in-time recovery where supported, tested key recovery, compatible schema rollback and a rehearsed application rollback. Define recovery point and recovery time objectives before onboarding customer workloads.</p>
        </>}
      ]
    },
    {
      slug:"troubleshooting",title:"Troubleshooting",summary:"Diagnose common CLI, dashboard, API, sandbox and evidence issues.",status:"reference",
      sections:[
        {id:"first-checks",title:"Start with the basics",body:<>
          <ul><li>Confirm the exact repository commit and the CLI version.</li><li>Check the local CLI environment with <code>workflo doctor</code>.</li><li>Confirm the control-plane health route is reachable from the configured environment.</li><li>Check that the caller's credential belongs to the correct project and has the required scope.</li><li>Read the run / mission ID, status, error and latest activity before retrying.</li></ul>
        </>},
        {id:"cli-troubles",title:"CLI installation and command errors",body:<>
          <p>If an editable install fails, confirm that the virtual environment is active and that pip is running from the Workflo repository root. Missing local dependencies may produce an import or worker-runtime error. Use the actual command's help output to confirm supported options.</p>
          <p>If <code>workflo run --dry-run</code> fails, correct the repository path, URL, revision or profile before attempting an execution.</p>
        </>},
        {id:"web-troubles",title:"Web App sign-in and connection issues",body:<>
          <p>Confirm that the local launcher is running and that the dashboard origin is the expected HTTPS loopback address. The self-signed local certificate is generated per launch; check its fingerprint rather than disabling TLS validation globally. Keep the account file and local state private.</p>
          <p>If the login quota is reached, wait for the configured window to expire. Do not clear Redis or bypass the quota.</p>
        </>},
        {id:"retry",title:"A lost response after mission submission",body:<>
          <p>Do not immediately submit a new request with a new idempotency key. The dashboard's manual retry flow retains the original request key while the panel remains mounted. After navigation or refresh, inspect the existing mission history before starting another inspection.</p>
        </>},
        {id:"evidence-trouble",title:"Evidence publication or verification failure",body:<>
          <p>An evidence write failure should not be shown as a successful completed mission. The current service removes a failed temporary output and rolls back for retry when publication fails before the database commit. Hard-crash orphan recovery is still an open gate. Preserve the failure details and do not manually relabel an artifact as verified.</p>
        </>},
        {id:"sandbox-trouble",title:"Sandbox startup and runtime issues",body:<>
          <p>Check the selected worker image, runtime availability, resource limits, network configuration and host prerequisites. A created sandbox may still fail before application execution. Distinguish image startup, dispatch, guest execution, QA failure, teardown and receipt errors.</p>
        </>}
      ]
    },
    {
      slug:"glossary",title:"Glossary and FAQ",summary:"Definitions for common Workflo terms and answers to common questions.",status:"reference",
      sections:[
        {id:"glossary",title:"Glossary",body:<>
          <DataTable headers={["Term","Definition"]} rows={[
            ["Admission","The control-plane decision to accept a request and bind it to project, revision, policy and attempt identity."],
            ["Agent","A bounded worker assigned a specific role and tool set."],
            ["Attempt","A single execution attempt belonging to a run."],
            ["Budget","The finite resource ceilings permitted to a mission or task."],
            ["Control plane","The API and services responsible for identity, admission, policy, dispatch and records."],
            ["Evidence","The outputs and observations collected to support a run or mission result."],
            ["Mission","A bounded workflow made up of one or more agent tasks."],
            ["Orchestrator","The authority that compiles, schedules, coordinates and reconciles mission tasks."],
            ["Policy","The rules describing what a task may do and what must be verified."],
            ["Receipt","A structured record binding claims to an execution and evidence; trust depends on the signing and verification path."],
            ["Run","The top-level request to perform a defined execution."],
            ["Sandbox","A separate execution environment with declared boundaries."],
            ["Revision","The exact source state, preferably identified by a full commit SHA."]
          ]}/>
        </>},
        {id:"faq",title:"Frequently asked questions",body:<>
          <h3>Does a completed run mean the tests passed?</h3><p>No. Run status and QA outcome are separate. Read the test result and decision evidence.</p>
          <h3>Does a created sandbox mean the customer's application ran?</h3><p>No. Sandbox allocation and application execution are different events. Inspect the run and evidence.</p>
          <h3>Is the current agent platform fully multi-agent?</h3><p>No. The implemented admission inspection path is one deterministic profile and one task. The general orchestrator and agent-to-agent communication protocol are remaining engineering work.</p>
          <h3>Can Workflo be used in production today?</h3><p>The release decision remains NO-GO as of 14 December 2026. Real application execution, strict isolation, trusted receipts, production infrastructure and independent review remain open.</p>
          <h3>Does a valid receipt prove the application is correct?</h3><p>No. It can support integrity and evidence checks, but cannot prove that the software has no defects or that the test suite was exhaustive.</p>
        </>}
      ]
    }
  ]
};
