import type { DocGroup } from "./types";
import { CodeBlock, DataTable, Note, StepList } from "./types";

export const desktopGroup: DocGroup = {
  title:"Desktop app and pilot",
  description:"The local manifest-verification desktop preview and the recommended first QA pilot.",
  items:[
    {
      slug:"desktop-overview",title:"Workflo Desktop preview",summary:"Install the Windows or Apple silicon preview and verify JSON/TOML manifests from a trusted local Git checkout.",status:"preview",updated:"14 December 2026",
      sections:[
        {id:"desktop-purpose",title:"A separate local verification surface",body:<>
          <p>Workflo Desktop is an installable local preview called <strong>Workflo Pilot</strong>. It starts a loopback-only service and opens the local dashboard in the default browser. The operator selects a trusted local Git checkout, creates a project, pins a manifest policy and verifies selected JSON or TOML files at an exact commit.</p>
          <p>This desktop preview is separate from the shared Workflo Web App and from the runner-based QA execution plane. It is a single-operator development manifest verifier. It does not run the checked-out application or its test suite, and it does not create a customer VM or prove runner isolation.</p>
        </>},
        {id:"desktop-packages",title:"Available preview packages",body:<>
          <DataTable headers={["Platform","Package","What CI tested"]} rows={[
            ["Windows x64","Workflo-Setup-x64.exe","Per-user installer, installed executable, browser workflow and silent uninstall on Windows Server 2022 x64."],
            ["Apple silicon","Workflo-arm64.dmg","DMG verification and mount, copy to a temporary Applications-style location, and installed executable browser workflow on macOS 15.8.3 arm64."]
          ]}/>
          <p>The package workflow completed successfully at source commit <code>3c13c52bbd522547057baa08687fe03c02384edb</code>.</p>
          <p><a href="https://github.com/Kshitij-Tripathi87/workflo/actions/runs/48949663122" target="_blank" rel="noreferrer">Open the Desktop pilot packages workflow and download its artifacts ↗</a>.</p>
          <p>The workflow artifacts are temporary CI downloads, not an approved public release. At the time of the 14 December status, GitHub listed expiry on 26 December 2026. Use the artifact names <code>Workflo-Windows-X64</code> and <code>Workflo-macOS-ARM64</code>.</p>
          <Note kind="warning" title="Draft preview — not a signed release">The packages belong to draft PR #125. Windows publisher signing and Apple Developer ID signing/notarization are absent. Clean-machine owner acceptance, default-browser behaviour and final owner sign-off remain open. Do not bypass Windows or macOS platform protections to install them.</Note>
        </>},
        {id:"desktop-capability",title:"What the desktop preview verifies",body:<>
          <StepList items={[
            {title:"Select a trusted local checkout",detail:"Choose a local Git repository that contains committed source. Git must be installed. The desktop app works with local Git objects; remote GitHub fetch, OAuth and team sharing are not part of this profile."},
            {title:"Create a local project",detail:"Give the project a name and bind it to the chosen checkout."},
            {title:"Configure a manifest policy",detail:"Select up to eight relative JSON or TOML manifest paths and a per-file size limit from the supported values."},
            {title:"Pin the exact commit",detail:"Enter or select the full commit SHA. The check reads the tracked Git blobs at that revision; unsaved working-tree edits do not change the result."},
            {title:"Verify manifests",detail:"Workflo checks the selected files for supported entry type, size, UTF-8 decoding and JSON or TOML syntax."},
            {title:"Inspect and export",detail:"Review the attempt timeline, manifest outcomes and file hashes, then export the local receipt and public key information for an integrity check."}
          ]}/>
        </>},
        {id:"desktop-result",title:"How to interpret the result",body:<>
          <p>A manifest can fail while the local preview execution itself completes. For example, a missing file or invalid JSON/TOML produces a failed manifest result. This is expected: the record should preserve the failure rather than treating the successful launch of the checker as a passing manifest.</p>
          <p>The preview can export a locally signed record. The signer and checker share the local OS account and the development key is stored on that machine. This provides limited local integrity checking, not an independent trust anchor or a production receipt.</p>
        </>},
        {id:"desktop-boundary",title:"What it does not do",body:<>
          <ul><li>It does not run the customer's application, build, unit tests, integration tests or browser tests.</li><li>It does not perform a remote GitHub checkout, OAuth sign-in or shared team workspace.</li><li>It does not execute code in a guest VM or prove filesystem, network, CPU or memory isolation.</li><li>It does not use an independent signing service or production-approved key custody.</li><li>It does not replace the shared Web App and Python CLI for the first application-QA pilot.</li></ul>
        </>}
      ]
    },
    {
      slug:"desktop-install",title:"Install and use Workflo Desktop",summary:"Windows x64 and macOS ARM64 installation, first launch, manifest verification and local recovery.",status:"preview",
      sections:[
        {id:"desktop-prerequisites",title:"Before installing",body:<>
          <ul><li>Install Git first and prepare a trusted local checkout with at least one commit.</li><li>Use the Windows x64 EXE only on Windows x64, or the ARM64 DMG only on Apple silicon. Intel Macs are not qualified by this build.</li><li>Close any existing Workflo Pilot preview service before switching packages.</li><li>Use synthetic or otherwise approved local repository data. The app runs on the same OS account as the operator.</li></ul>
        </>},
        {id:"desktop-install-windows",title:"Windows x64",body:<>
          <ol><li>Download the <code>Workflo-Windows-X64</code> artifact from the <a href="https://github.com/Kshitij-Tripathi87/workflo/actions/runs/48949663122" target="_blank" rel="noreferrer">Desktop pilot packages workflow</a>.</li><li>Extract the artifact ZIP and run <code>Workflo-Setup-x64.exe</code>. The package installs per-user.</li><li>Open <strong>Workflo Pilot</strong> from the Start menu.</li><li>On first launch, choose a trusted Git checkout root when prompted.</li><li>Use Windows Settings to uninstall the preview when needed.</li></ol>
        </>},
        {id:"desktop-install-macos",title:"macOS Apple silicon",body:<>
          <ol><li>Download the <code>Workflo-macOS-ARM64</code> artifact from the <a href="https://github.com/Kshitij-Tripathi87/workflo/actions/runs/48949663122" target="_blank" rel="noreferrer">Desktop pilot packages workflow</a>.</li><li>Open <code>Workflo-arm64.dmg</code>.</li><li>Drag <code>Workflo.app</code> to Applications.</li><li>Eject the mounted disk and open Workflo from Applications.</li><li>To uninstall, stop the preview service and remove the app from Applications.</li></ol>
          <Note kind="warning" title="Unsigned preview">The current packages are not signed/notarized. Do not disable Gatekeeper or bypass endpoint security policy to open them. Use only on a machine where the owner has explicitly approved this development preview.</Note>
        </>},
        {id:"desktop-first-launch",title:"First launch and service lifecycle",body:<>
          <p>Workflo opens a local dashboard in the default browser. The local service listens on loopback at port <code>8765</code>. The first launch prompts for a trusted checkout root; later starts reuse the saved checkout roots.</p>
          <p>If the app reports that the service is already running, choose Open to open the dashboard or Stop to stop the service. Use the desktop app's lifecycle prompt when switching checkout roots. Closing the browser tab alone does not stop the local service.</p>
          <p>Use only trusted local repositories. The preview can access the configured checkout's local Git objects and history. Remote GitHub fetch, OAuth and team sharing are unavailable in this profile.</p>
        </>},
        {id:"desktop-rehearsal",title:"Rehearse manifest verification",body:<>
          <StepList items={[
            {title:"Open Projects",detail:"Create a project and select the configured checkout."},
            {title:"Configure manifest checks",detail:"Choose the tracked JSON/TOML files. The policy supports up to eight paths and the supported file-size limits."},
            {title:"Save the policy revision",detail:"For the Workflo source checkout, the acceptance rehearsal used package.json and apps/control-plane/pyproject.toml as separate paths."},
            {title:"Check the full commit",detail:"Confirm that the displayed commit is the exact revision you intend to inspect."},
            {title:"Run Verify manifests",detail:"The checker reads the selected Git blobs at that commit. Unsaved working-tree changes are excluded."},
            {title:"Exercise a negative case",detail:"Add a deliberately missing manifest such as missing.json to a new policy revision and confirm that the manifest result fails while the checker run itself completes."},
            {title:"Export and inspect",detail:"Export the receipt, preserve the public key through a trusted local channel and verify the exported payload in a separate process."}
          ]}/>
        </>},
        {id:"desktop-verify",title:"Verify an exported local record",body:<>
          <p>The verifier uses the local preview Python environment. Replace the file and key placeholders with the receipt export and the public key recorded from Settings.</p>
          <CodeBlock title="PowerShell" code={"& \"$env:LOCALAPPDATA\\WorkfloPreview\\venv\\Scripts\\python.exe\" scripts\\preview.py verify --file .\\receipt.json --public-key \"REPLACE_WITH_RECORDED_PUBLIC_KEY\""}/>
          <p>Do not trust a cached <code>valid</code> flag inside the export. The verifier checks the signed payload. Preserve the original receipt and key fingerprint for the review.</p>
        </>},
        {id:"desktop-state",title:"Local data and recovery",body:<>
          <DataTable headers={["Platform","Local state directory"]} rows={[
            ["Windows","%LOCALAPPDATA%\\WorkfloPreview"],
            ["macOS","~/.local/share/WorkfloPreview"]
          ]}/>
          <p>The local directory contains the preview database, configuration, logs and development signing key. Uninstalling preserves local records and the development key. Keep them private and back them up only when the service is stopped.</p>
          <p>If the private key is missing while the database still exists, restore the matching key from backup. Do not generate a replacement key to validate older records. If a browser tab loses authorisation, reopen the dashboard from the desktop app to obtain a new one-use launch ticket.</p>
        </>}
      ]
    },
    {
      slug:"desktop-acceptance",title:"Desktop qualification and release status",summary:"What the Windows and macOS CI jobs proved, what remains for owner acceptance and release.",status:"reference",
      sections:[
        {id:"desktop-ci",title:"CI installation and smoke evidence",body:<>
          <p>The <a href="https://github.com/Kshitij-Tripathi87/workflo/actions/runs/48949663122" target="_blank" rel="noreferrer">Desktop pilot packages workflow</a> passed at commit <code>3c13c52bbd522547057baa08687fe03c02384edb</code>.</p>
          <DataTable headers={["Check","Windows Server 2022 x64","macOS 15.8.3 ARM64"]} rows={[
            ["Installer/package","EXE installed silently and uninstall verified.","DMG verified and mounted; app copied out and tested."],
            ["Installed app browser smoke","1 passed, 0 failed, 0 skipped.","1 passed, 0 failed, 0 skipped."],
            ["Preview API tests","16 passed, 0 failed, 0 skipped.","16 passed, 0 failed, 0 skipped."]
          ]}/>
          <p>These are hosted CI checks and smoke tests on the stated runner images. They are not clean owner-machine acceptance or publisher-signing checks.</p>
        </>},
        {id:"desktop-open",title:"Open desktop release gates",body:<>
          <ul><li>Owner acceptance on clean Windows and Apple silicon Mac machines.</li><li>Windows publisher code signing and macOS Developer ID signing / notarization.</li><li>Interactive folder selection, default browser association, downloaded-file quarantine and owner sign-off.</li><li>Upgrade, restart, stop, uninstall and local-state preservation rehearsed by the owner on target machines.</li><li>Approved GitHub Release with provenance and checksums, rather than relying on expiring CI artifacts.</li></ul>
          <Note kind="warning" title="Desktop preview is not a release">PR #125 remains draft and unmerged. The CI artifacts are time-limited and do not constitute an approved public installer release.</Note>
        </>},
        {id:"desktop-trust",title:"Trust boundary",body:<>
          <p>The local signer shares the operator account with the manifest checker. The app has access to the selected checkout and the local preview database. A valid local signature supports integrity checking against the recorded key, but it does not prove that an independent service observed the work, that a guest was isolated or that a production runner executed the application.</p>
        </>}
      ]
    }
  ]
};
