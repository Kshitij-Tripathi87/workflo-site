import type { DocGroup } from "./types";
import { CodeBlock, DataTable, Note, StepList } from "./types";

export const cliGroup: DocGroup = {
  title: "Run Workflo CLI",
  description: "A command-line workflow for developers and automation engineers.",
  items: [
    {
      slug:"cli-overview",title:"CLI overview",summary:"Understand the Python execution CLI and the newer native Go client.",status:"reference",
      sections:[
        {id:"which-cli",title:"There are two CLI implementations",body:<>
          <p>The repository contains a Python CLI used for source-based local development execution and a Go-native CLI pilot. They have different responsibilities and different levels of implementation. Choose the one that matches the job you need to do.</p>
          <DataTable headers={["CLI","What it does today","Best use"]} rows={[
            [<strong>Python CLI</strong>,"Initialise a project, inspect host readiness, create and run a sandboxed test workflow in the documented development profile, inspect run state and verify local receipts.","Local development, CLI-based sandbox creation and development execution."],
            [<strong>Native Go CLI</strong>,"Help, version, OAuth device login/status/logout, diagnostic checks and a syntax-only run preview.","Native-client development and authentication / dry-run qualification."]
          ]}/>
          <Note kind="warning" title="The Go client is not the sandbox execution CLI yet">The native Go CLI README explicitly states that it does not submit or cancel runs, create sandboxes, execute workloads or verify receipts. Use the Python CLI for the existing CLI sandbox workflow.</Note>
        </>},
        {id:"what-cli-does",title:"What the CLI is for",body:<>
          <p>The CLI lets a developer prepare a project and request an execution without switching into the browser. It is useful for repeatable local workflows and for scripts that run in an engineering pipeline.</p>
          <p>For a normal Python CLI workflow, the sequence is: initialise configuration, inspect the local machine, preview the requested run, execute using the available runtime profile, inspect the status and review the output. The exact capabilities available depend on the installed CLI version and the runtime profile configured for that environment.</p>
        </>},
        {id:"safe-first",title:"Recommended first-time sequence",body:<>
          <StepList items={[
            {title:"Install from the Workflo source repository",detail:"Use the editable installation guide. This is a developer setup, not a public package-manager release."},
            {title:"Initialise the project",detail:"Run workflo init to create the local .workflo configuration and default policy file."},
            {title:"Check the environment",detail:"Run workflo doctor and read each capability result. Do not infer production readiness from one passing check."},
            {title:"Preview the execution",detail:"Run workflo run with --dry-run to validate inputs and show the plan without creating a container."},
            {title:"Create and run in the available profile",detail:"Use workflo run with the desired profile. The current local CLI sandbox path is a development path, not the accepted production microVM boundary."},
            {title:"Review evidence",detail:"Inspect the run status and generated outputs. Use workflo verify only with a trusted public key and the expected receipt/evidence files."}
          ]}/>
        </>},
        {id:"command-boundary",title:"A command being present is not a release claim",body:<>
          <p>The Python command surface contains more functionality than the Go pilot, but the repository still treats the overall platform as pre-release. A local run does not establish that a customer runner is authorised, that strict isolation passed acceptance or that an application test executed successfully in the target production topology.</p>
        </>}
      ]
    },
    {
      slug:"cli-python",title:"Python CLI — install and run",summary:"Set up the source-based CLI and use its development sandbox workflow.",status:"preview",
      sections:[
        {id:"requirements",title:"Prerequisites",body:<>
          <DataTable headers={["Requirement","Purpose"]} rows={[
            ["Python 3.11 or later","Runs the Workflo CLI and supporting packages."],
            ["Git","Clones Workflo and the repository being tested."],
            ["pip and venv","Install packages in an isolated Python environment."],
            ["Linux / WSL2 for the documented Linux runtime","Provides the namespace and host tools used by the development runtime path."],
            ["Docker for Docker-backed worker execution","Required by the applicable Docker executor path. Docker availability must be checked on the machine that will run the task."]
          ]}/>
        </>},
        {id:"clone",title:"1. Clone Workflo",body:<>
          <CodeBlock title="Terminal" code={"git clone https://github.com/Kshitij-Tripathi87/workflo.git\ncd workflo\ngit checkout --detach 5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb"}/>
          <p>Commands in this guide are run from the Workflo repository root unless the step explicitly changes directory.</p>
        </>},
        {id:"venv",title:"2. Create and activate a virtual environment",body:<>
          <p>A virtual environment prevents Workflo's Python dependencies from changing other Python projects on the machine.</p>
          <CodeBlock title="Linux / macOS / WSL2" code={"python3 -m venv .venv\nsource .venv/bin/activate"}/>
          <CodeBlock title="Windows PowerShell" code={"py -3.11 -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1"}/>
          <p>Keep the virtual environment local to the checkout and do not commit it.</p>
        </>},
        {id:"install",title:"3. Install the source packages",body:<>
          <p>Install the package set documented by the Workflo repository README. Editable installation points the environment at the checked-out source.</p>
          <CodeBlock title="Terminal — repository root" code={"python -m pip install --upgrade pip\npython -m pip install -e packages/workflo-schema -e packages/workflo-utils \\\n  -e packages/sandbox-isolation -e packages/sandbox-runtime -e supervisor \\\n  -e packages/probe-engine -e packages/cortex-auth \\\n  -e apps/sandbox-executor -e apps/workflo-cli"}/>
          <p>Install from the repository root. The relative paths will not resolve correctly if you run the command from inside apps/workflo-cli.</p>
        </>},
        {id:"check",title:"4. Check that the CLI is installed",body:<>
          <CodeBlock title="Terminal" code={"workflo --version\nworkflo --help\nworkflo init --help\nworkflo doctor --help\nworkflo run --help"}/>
          <p>The Python CLI project metadata currently reports version 1.1.1. The available command help is the final authority for the exact flags supported by the installed checkout.</p>
        </>},
        {id:"init",title:"5. Initialise your application repository",body:<>
          <p>Change into the application repository that you want to test, then initialise Workflo's project configuration. This creates a local .workflo directory and a default policy file; it does not rewrite your application source.</p>
          <CodeBlock title="Terminal — application repository" code={"cd /path/to/your/application\nworkflo init\nworkflo doctor"}/>
          <p>If configuration already exists, inspect it before regenerating. The command requires an explicit force option to overwrite existing configuration.</p>
        </>},
        {id:"preview",title:"6. Preview before running",body:<>
          <p>Use a dry run to validate the selected source, profile and resource settings without creating a Docker container or executing tests.</p>
          <CodeBlock title="Preview a local repository" code={"workflo run --path . --test --dry-run"}/>
          <CodeBlock title="Preview a remote Git repository" code={"workflo run \\\n  --repo https://github.com/example/application.git \\\n  --commit-sha 0123456789abcdef0123456789abcdef01234567 \\\n  --test --security --dry-run"}/>
          <p>Read the plan before proceeding. For reproducible QA, pin a full commit SHA rather than relying on a branch that may move.</p>
        </>},
        {id:"execute",title:"7. Create a sandbox and execute the requested checks",body:<>
          <p>In the Python CLI workflow, sandbox creation is part of the run operation. The CLI resolves the run specification, prepares the configured execution environment and asks the executor to create the sandbox before the checks begin.</p>
          <CodeBlock title="Run surface tests in the local development profile" code={"workflo run --path . --test"}/>
          <CodeBlock title="Run tests plus security probes" code={"workflo run \\\n  --repo https://github.com/example/application.git \\\n  --commit-sha 0123456789abcdef0123456789abcdef01234567 \\\n  --test --security \\\n  --timeout 600 --memory 2048 --cpu 2.0"}/>
          <p>For a web application, provide the start command and port when selecting the web tier.</p>
          <CodeBlock title="Run the web probe tier" code={"workflo run \\\n  --repo https://github.com/example/application.git \\\n  --commit-sha 0123456789abcdef0123456789abcdef01234567 \\\n  --web \\\n  --start-command \"python app.py\" \\\n  --port 5000"}/>
          <Note kind="warning" title="Runtime profile matters">The current Docker and Linux namespace/bubblewrap paths are development and CI execution paths. They are not accepted substitutes for the Firecracker/KVM production isolation gate. Do not use this development guide as approval to run untrusted customer code in production.</Note>
        </>},
        {id:"status-verify",title:"8. Inspect the run and verify evidence",body:<>
          <CodeBlock title="Show the latest run state" code={"workflo status"}/>
          <CodeBlock title="Inspect a specific run state" code={"workflo status --run 00000000-0000-0000-0000-000000000001"}/>
          <CodeBlock title="Inspect a receipt" code={"workflo inspect ./receipt.json"}/>
          <p>Where the run produced a receipt and evidence bundle, verify it with the relevant trusted public key.</p>
          <CodeBlock title="Offline receipt verification" code={"workflo verify \\\n  --receipt ./receipt.json \\\n  --pubkey ./receipt-key.pub.pem \\\n  --evidence ./evidence"}/>
          <p>Verification checks the signed claims and the evidence supplied to the verifier. It does not prove that the tests were exhaustive or that the application contains no defects.</p>
        </>},
        {id:"python-limits",title:"Current limitations",body:<>
          <ul><li>The setup above installs from source; it is not a published stable installer.</li><li>The default local runtime is not production-accepted for untrusted workloads.</li><li>The current mission inspection agent does not run the application's tests.</li><li>A successful local run does not qualify production dispatch, Firecracker/KVM isolation or trusted receipt custody.</li></ul>
        </>}
      ]
    },
    {
      slug:"cli-go",title:"Native Go CLI — development pilot",summary:"Build and use the native client for sign-in, diagnostics and dry-run preview.",status:"preview",
      sections:[
        {id:"go-role",title:"What the Go CLI currently does",body:<>
          <p>The Go-native CLI is an incremental client pilot. Replace example domains, commit SHAs, run IDs and file paths with values from your own checkout and environment before running the examples. It provides help and version output, OAuth device authentication, basic diagnostics and an offline dry-run preview. It is not yet the full sandbox creation or execution client.</p>
          <DataTable headers={["Capability","Status"]} rows={[
            ["Help and version","Implemented in the pilot."],
            ["auth login / status / logout","Implemented using the control-plane OAuth device endpoints."],
            ["doctor","Implemented; strict runner readiness remains NOT_ASSESSED."],
            ["run --dry-run","Syntax-only preview. Does not submit a run."],
            ["Sandbox creation and execution","Not implemented in this Go pilot."],
            ["Receipt verification","Not implemented in this Go pilot."]
          ]}/>
        </>},
        {id:"go-prerequisites",title:"Prerequisites",body:<>
          <p>The checked-in Go module declares Go 1.25.5. You also need the repository source and a supported operating-system credential vault for refresh-token storage: macOS Keychain, Windows Credential Manager or Linux Secret Service.</p>
        </>},
        {id:"go-build",title:"Build and test from source",body:<>
          <CodeBlock title="Terminal" code={"git clone https://github.com/Kshitij-Tripathi87/workflo.git\ncd workflo\ngit checkout --detach 5d40f7cc3b822db8101bf6d0ffa3d100ef0433bb\ncd apps/workflo-cli-go\ngo test ./...\ngo run ./cmd/workflo --help\ngo run ./cmd/workflo --version"}/>
        </>},
        {id:"go-auth",title:"Sign in with device authorization",body:<>
          <p>For a hosted environment, configure the HTTPS control-plane URL and start the device flow.</p>
          <CodeBlock title="Linux / macOS / WSL2" code={"export WORKFLO_AUTH_BASE_URL=https://control.example.invalid\ngo run ./cmd/workflo auth login\ngo run ./cmd/workflo auth status"}/>
          <CodeBlock title="Windows PowerShell" code={"$env:WORKFLO_AUTH_BASE_URL = \"https://control.example.invalid\"\ngo run ./cmd/workflo auth login\ngo run ./cmd/workflo auth status"}/>
          <p>Approve the displayed user code in the browser. The CLI does not handle the account password. Refresh credentials are stored only in the OS credential vault. There is deliberately no plaintext file fallback.</p>
          <CodeBlock title="Log out" code={"go run ./cmd/workflo auth logout"}/>
        </>},
        {id:"go-doctor",title:"Run diagnostics",body:<>
          <CodeBlock title="Local diagnostics" code={"go run ./cmd/workflo doctor --json"}/>
          <CodeBlock title="Check control-plane health" code={"go run ./cmd/workflo doctor --control-plane https://control.example.invalid --json"}/>
          <p>A successful health request confirms only that the health endpoint responded. It does not establish authentication, run admission, runner eligibility or isolation.</p>
        </>},
        {id:"go-preview",title:"Preview a run",body:<>
          <CodeBlock title="Dry-run only" code={"go run ./cmd/workflo run \\\n  --repo https://github.com/example/application \\\n  --ref 0123456789abcdef0123456789abcdef01234567 \\\n  --test --dry-run --json"}/>
          <p>The preview validates the repository URL and full lowercase commit SHA format. It does not check repository access or commit existence, evaluate policy, select a runner, submit a run or create a sandbox.</p>
        </>},
        {id:"go-boundary",title:"What must wait",body:<>
          <Note kind="warning" title="Do not mistake the native pilot for a complete CLI">Run submission, cancellation, runner enrolment and claiming, sandbox execution and receipt verification remain outside the current Go pilot. Use the Python CLI for the documented development sandbox workflow.</Note>
        </>}
      ]
    },
    {
      slug:"cli-reference",title:"CLI command reference",summary:"A quick index of the current Python and Go command surfaces.",status:"reference",
      sections:[
        {id:"python-commands",title:"Python CLI commands",body:<>
          <DataTable headers={["Command","Purpose"]} rows={[
            ["workflo init","Detect project language, package manager and test framework; generate .workflo configuration and a default policies file."],
            ["workflo doctor","Report local host and runtime readiness."],
            ["workflo run","Create the configured sandbox execution and run the requested profile."],
            ["workflo run --dry-run","Validate and display a plan without creating the sandbox."],
            ["workflo status","Read the local run-state snapshot for the latest or specified run."],
            ["workflo run-dev","Run the documented pinned local development check; development-only."],
            ["workflo verify","Verify a supplied receipt using the public key and evidence."],
            ["workflo inspect","Read and inspect a receipt/evidence record."],
            ["workflo explain","Explain recorded findings; read-only."],
            ["workflo keygen","Generate an Ed25519 keypair for supported local signing workflows."],
            ["workflo auth","Manage authentication and profiles."],
            ["workflo org / workspace","Organisation and workspace management commands."],
            ["workflo config","Manage local model and CLI configuration."],
            ["workflo security-gate","Run the configured adversarial suites used as a release barrier."]
          ]}/>
        </>},
        {id:"run-profiles",title:"Run profile flags",body:<>
          <DataTable headers={["Flag","Purpose","Important requirement"]} rows={[
            ["--test","Surface tests and basic smoke checks.","Functional profile."],
            ["--deep-test","Deep tests including generated edge cases and API contract checks.","Requires the matching deep worker image and approved model configuration."],
            ["--aggressive-test","Aggressive testing such as fuzz, property-based and chaos checks.","Use only in a bounded test environment."],
            ["--security","Security and tenant/network isolation probes.","Can be combined with a functional profile."],
            ["--web","Browser probes against a running application.","Requires a start command and port or equivalent project configuration."]
          ]}/>
          <p>Only one functional tier should be selected at a time. Security can be combined with a functional tier.</p>
        </>},
        {id:"resource-flags",title:"Resource and source options",body:<>
          <DataTable headers={["Flag","Purpose"]} rows={[
            ["--repo","Use a Git repository URL."],
            ["--path","Use a local source directory instead of a remote repository."],
            ["--commit-sha","Pin the exact commit."],
            ["--ref","Resolve a branch or tag to an immutable commit."],
            ["--timeout","Set the execution timeout in seconds."],
            ["--memory","Set the memory limit in MB."],
            ["--cpu","Set the CPU limit in cores."],
            ["--worker-image / --deep-worker-image / --web-worker-image","Choose the worker image for the selected task tier."],
            ["--output","Write the result JSON to a file."],
            ["--dry-run","Validate and print the execution plan without starting the sandbox."]
          ]}/>
        </>},
        {id:"go-commands",title:"Go native command reference",body:<>
          <DataTable headers={["Command","Current function"]} rows={[
            ["workflo --help / --version","Top-level help and version."],
            ["workflo auth login","Start device authorisation."],
            ["workflo auth status","Report local credential presence, not server validity."],
            ["workflo auth logout","Remove local credentials and attempt revocation."],
            ["workflo doctor [--json]","Basic diagnostic report."],
            ["workflo run ... --dry-run","Syntax-only run preview."]
          ]}/>
        </>},
        {id:"exit-behaviour",title:"Exit codes and automation",body:<>
          <p>Automation should use the process exit code and structured output where the command provides it. A non-zero exit is not necessarily a failed test: it may represent invalid input, missing dependencies, an authentication problem, an unavailable runtime or an infrastructure failure. Inspect the command output and run record before mapping an exit code to a release decision.</p>
        </>}
      ]
    },
    {
      slug:"sandbox-cli",title:"Create a sandbox from the CLI",summary:"Use the command-line workflow to prepare a project and create a sandboxed execution.",status:"preview",
      sections:[
        {id:"sandbox-cli-concept",title:"Sandbox creation is part of the run workflow",body:<>
          <p>The current Python CLI creates the sandbox as part of the <code>workflo run</code> workflow. It is not a separate command that merely allocates an empty machine and leaves it running. The run definition tells Workflo what source to prepare, which profile to execute and what resource limits to apply. The executor then provisions the selected development runtime for that task.</p>
          <p>The newer Go-native CLI does not yet implement this workflow. It is limited to authentication, diagnostics and dry-run preview.</p>
        </>},
        {id:"sandbox-cli-prepare",title:"Prepare the repository",body:<>
          <CodeBlock title="Initialise and inspect" code={"cd /path/to/application\nworkflo init\nworkflo doctor"}/>
          <p>Review the generated configuration and the default policy before requesting an execution. Confirm that your selected environment, test profile, resource limits and network requirements are appropriate for the repository.</p>
        </>},
        {id:"sandbox-cli-preview",title:"Preview the sandbox request",body:<>
          <CodeBlock title="Preview the plan" code={"workflo run --path . --test --dry-run"}/>
          <p>Dry-run is a planning step. It validates the inputs and prints the proposed execution plan; it does not allocate a sandbox or launch tests.</p>
        </>},
        {id:"sandbox-cli-create",title:"Create and run the sandbox",body:<>
          <CodeBlock title="Create a local development execution" code={"workflo run --path . --test"}/>
          <CodeBlock title="Create a revision-pinned repository execution" code={"workflo run \\\n  --repo https://github.com/example/application.git \\\n  --commit-sha 0123456789abcdef0123456789abcdef01234567 \\\n  --test --security"}/>
          <p>Choose the test profile required by the job. For a web task, use <code>--web</code> and provide the application start command and port. Configure the worker image and resource ceilings as required by the environment.</p>
        </>},
        {id:"sandbox-cli-inspect",title:"Inspect and clean up",body:<>
          <p>Use <code>workflo status</code> to inspect the local run state. The executor is responsible for the sandbox lifecycle and teardown for its supported runtime. Read the run outcome and any cleanup failures; do not assume that process completion is proof that teardown succeeded.</p>
        </>},
        {id:"sandbox-cli-limits",title:"Runtime limitations",body:<>
          <Note kind="warning" title="Development execution is not production acceptance">The current Docker and Linux namespace/bubblewrap profiles are for development and CI. Production execution of untrusted customer code requires the Firecracker/KVM boundary, authenticated runner assignment, independent teardown verification and trusted receipt acceptance. The production isolation gate has not passed.</Note>
        </>}
      ]
    }
  ]
};
