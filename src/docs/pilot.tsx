import type { DocGroup } from "./types";
import { CodeBlock, DataTable, Note, StepList } from "./types";

export const pilotGroup: DocGroup = {
  title:"First QA pilot",
  description:"A focused cross-surface pilot plan using the shared Web App and Python CLI.",
  items:[
    {
      slug:"pilot-plan",title:"Recommended first QA pilot",summary:"Use the shared Web App and Python CLI to prove one revision-pinned application run end to end.",status:"design",updated:"14 December 2026",
      sections:[
        {id:"pilot-decision",title:"Recommended surface choice",body:<>
          <p>For the first application-QA pilot, use the <strong>shared Web App</strong> and the <strong>Python CLI</strong>. These are the two usable preview paths for the team workflow and CLI workflow. Keep the desktop app available for local manifest verification and perform its clean-machine owner acceptance in parallel if an installable preview is needed. Defer native Go CLI run parity unless native distribution is a condition of the pilot.</p>
          <DataTable headers={["Surface","Usable scope today","Next proof"]} rows={[
            ["Desktop app","Windows x64 EXE and macOS ARM64 DMG preview; local manifest verification from a trusted checkout.","Clean-machine owner acceptance, signing/notarization and approved release."],
            ["Shared Web App","Sign-in, project permissions, pinned policy, commit admission, run history, deterministic inspection, activity and evidence review; graceful-restart recovery exercised.","End-to-end one-click sandbox provisioning and real application tests on an authorised runner."],
            ["Python CLI","Usable CLI today; clean install and dry-run passed at its pinned revision; development execution, status and evidence commands.","One install-to-result journey against a real fixture application, including a failed check and cancellation."],
            ["Native Go CLI","Authentication, diagnostics and syntax-only dry-run pilot.","Authenticated shared run submission, status, evidence and later sandbox execution."]
          ]}/>
        </>},
        {id:"pilot-goal",title:"Pilot objective: one shared run",body:<>
          <p>Prove one logical run that begins with a pinned source revision and policy, provisions a sandbox on the authorised runner, runs the application's existing tests and returns the same run identity, outcome and evidence to both the Web App and Python CLI.</p>
          <p>The two surfaces must be different clients of the same control-plane run and evidence records. Do not build two separate execution paths that happen to return similar-looking reports.</p>
        </>},
        {id:"pilot-flow",title:"End-to-end acceptance sequence",body:<>
          <StepList items={[
            {title:"Prepare a deterministic fixture application",detail:"Use a small repository with an existing test suite and a full commit SHA. Include a known passing baseline and a controllable failing test."},
            {title:"Pin project policy and source",detail:"Use the same project, commit SHA, verification policy digest and execution profile from both clients."},
            {title:"Provision the sandbox",detail:"Create the execution sandbox through the authorised runner path. Record the assigned runner, runtime image, sandbox ID and applied isolation settings."},
            {title:"Execute the application's existing tests",detail:"Run the repository's declared test command inside the sandbox. Capture the exact command, exit code, test totals, logs and artifact digests."},
            {title:"Expose one shared run",detail:"Confirm that the Web App and Python CLI retrieve the same run ID, attempt, source revision, policy, task states, QA result and evidence references."},
            {title:"Exercise failure and cancellation",detail:"Run the controlled failing fixture and then a long-running fixture that can be cancelled. Verify both results and their cleanup evidence."},
            {title:"Verify evidence and teardown",detail:"Check evidence integrity, reject a tampered artifact, verify the runner lease is fenced and record successful sandbox teardown before finalising the run."}
          ]}/>
        </>},
        {id:"pilot-matrix",title:"Required pass, failure and cancellation cases",body:<>
          <DataTable headers={["Scenario","Expected result","Evidence required"]} rows={[
            ["Pass","The fixture's existing tests execute and pass; the run completes successfully.","Pinned source and policy, sandbox identity, command, test counts, exit code, logs, result digest and verified teardown."],
            ["Failure","A deliberately failing test executes and is reported as failed; the run must not be presented as a pass.","Failing test identity, captured failure output, non-zero test outcome, exit code and evidence digest."],
            ["Cancellation","A running task receives cancellation, stops within the defined bound and cannot continue producing side effects.","Cancel request/event, worker acknowledgement, final task state, process/guest stop proof and verified sandbox teardown."]
          ]}/>
          <p>For every scenario, both clients must show the same immutable run and attempt identities and the same authoritative result and evidence references.</p>
        </>},
        {id:"pilot-cross-surface",title:"Cross-surface consistency checks",body:<>
          <ul><li>Submitting the same request twice with the same idempotency key returns the same logical run instead of duplicating execution.</li><li>Reusing a key for a different commit or policy is rejected as a conflict.</li><li>Web App and Python CLI agree on source SHA, policy digest, run / attempt IDs, task states, QA outcome and artifact digests.</li><li>A failed QA check remains failed even if the runner process completed successfully.</li><li>A missing receipt, unavailable resource measurement or incomplete teardown is never promoted to verified.</li><li>Cancellation, timeout, worker loss and restart preserve an auditable final state.</li><li>A tampered receipt or evidence artifact is rejected by an independent verifier.</li></ul>
        </>},
        {id:"pilot-priorities",title:"Implementation order",body:<>
          <DataTable headers={["Order","Work","Exit condition"]} rows={[
            ["P0.1","Unify shared run contract for Web App and Python CLI.","Both submit/read the same revision-, policy- and idempotency-bound run resource."],
            ["P0.2","Prove one-click sandbox provisioning on the authorised runner.","Provision, attach to run, observe lifecycle and verify teardown with retained evidence."],
            ["P0.3","Connect the actual fixture application's test command.","Pass and fail scenarios execute in the sandbox and publish structured results."],
            ["P0.4","Complete cancellation and recovery.","Cancellation, timeout, worker loss and crash-recovery cases end in explicit states; no orphaned live workload."],
            ["P0.5","Unify result and evidence presentation.","CLI and Web App show identical run identity, QA outcome and evidence digests."],
            ["P0.6","Independent execution and isolation review.","Reviewer accepts runner identity, enforcement, teardown and evidence/receipt trust boundaries."]
          ]}/>
          <p>Continue Docker image startup, hard-crash recovery and security remediation alongside the execution work where dependencies permit. Keep strict Firecracker/KVM isolation and trusted receipt acceptance as separate release gates; do not infer them from application test success.</p>
        </>},
        {id:"pilot-parallel",title:"Parallel work and deferred work",body:<>
          <p>Desktop owner acceptance can proceed in parallel: install the EXE on a clean Windows machine and the DMG on a clean Apple silicon Mac, exercise manifest pass/fail, restart and stop, verify a tampered export is rejected, then complete signing/notarization and release checks.</p>
          <p>Native Go CLI parity is deliberately deferred. After the shared run contract is stable, implement authenticated run submission, polling/status, cancellation, artifact/evidence retrieval and receipt verification. Only then add its sandbox execution and release packaging.</p>
          <Note kind="warning" title="Pilot is not production authorisation">The first QA pilot should use only the explicitly authorised fixture application and runner environment. Customer production QA remains NO-GO until strict isolation, independent teardown, trusted evidence/receipts, production recovery and independent security approval are accepted.</Note>
        </>}
      ]
    }
  ]
};
