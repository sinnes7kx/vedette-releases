# Vedette

**Prove it. Fix it. Prove the fix.**

Vedette is a Windows-first, local-first app for **authorized** security assessment. It records who
authorized an engagement and what is in scope, runs checks and tools only within that scope, merges their
findings into issues and proves the ones it can with a harmless check. After a fix, a retest proves the
fix. Everything runs and is stored on your own computer.

Use it only on systems you own or have written permission to test. Vedette enforces the scope you
declare, but it cannot prove that you were authorized. See [SECURITY.md](SECURITY.md).

What is built and verified is listed in [DEVELOPMENT_STATUS.md](DEVELOPMENT_STATUS.md). Product direction
is in [ROADMAP.md](ROADMAP.md), and the changes are in [CHANGELOG.md](CHANGELOG.md).

## What it does

- **Engagements and scope.** An engagement holds the authorizer, a reference, a time window and the
  scope (hosts, IPs, CIDRs and URLs, with exclusions). Once it is active, its authorization can't be
  edited. Every check is compared with it before anything is contacted, and again right before it runs.
- **Assessments.** A website checkup (Quick, Standard, or Deep, which crawls the site and tests every
  input with harmless values), a site crawl, a browser crawl for JavaScript sites (Playwright driving
  the installed Edge, locked to scope; Deep proves XSS by execution with a screenshot), a
  sensitive-files check, nmap (with offline CVE matching, actively exploited first), WhatWeb, sslscan,
  Nikto, Nuclei and a route trace, all through fixed, reviewed profiles. There is no free-form command
  interface. Targets are DNS-pinned to the addresses that passed the scope check.
- **OWASP ZAP.** Vedette runs ZAP headless with fixed profiles behind its scope proxy: Baseline
  (read-only crawl and passive rules), Standard and Deep (active rules, only where the engagement allows
  state changes). Install it from System & tools.
- **Recorded logins.** Log in once in a Vedette browser window; authenticated runs (browser crawl, ZAP
  and the built-in checks) then log in by themselves and again when the session runs out. The password
  stays in Windows Credential Manager.
- **Imports.** Burp Suite and OWASP ZAP results, ZAP HAR traffic coverage against an OpenAPI file, and
  Terraform plan review for AWS.
- **Issues and proof.** Findings from all tools are merged into issues with suggested CVSS scores. Proof
  checks re-test an issue without causing harm. An issue is **verified** when the check reproduces it and
  **fixed** when a retest no longer does. A regression watch re-checks proven issues on a schedule.
- **Reports.** A client report and a retest letter as HTML, PDF and Word. Every download is signed
  (Ed25519), and **Verify a document** checks whether a report was altered.
- **Testing Lab.** Lessons and simulators on a fictional app with synthetic data, the Acme Office
  practice storefront, and a local lab replica on 127.0.0.1 that reproduces an engagement's kinds of
  weaknesses. Nothing in the Lab contacts a real system.
- **Recovery and audit.** A recovery journal saves the original state before any change and verifies
  each restore. The audit log is append-only.

## Install (Windows)

1. Download `Vedette-Setup.exe` from the latest release:
   **[github.com/sinnes7kx/vedette-releases/releases/latest](https://github.com/sinnes7kx/vedette-releases/releases/latest)**.
2. Optional: check the file against the SHA-256 in the release notes:
   `Get-FileHash .\Vedette-Setup.exe -Algorithm SHA256` in PowerShell.
3. Run it and accept the licence agreement. It installs for your Windows account only, needs no
   administrator rights and includes its own Python. The installer isn't code-signed yet, so Windows
   SmartScreen may warn you: choose **More info → Run anyway**.
4. Open **Vedette** from the Start menu (or the finish page).

**Updating:** Vedette checks the releases page once an hour and shows **"vX.Y.Z available"** in the
sidebar. Download that installer and run it over the existing installation: projects, engagements,
recorded logins and settings are kept. Vedette 0.2.x can't see the new releases page, so install 0.3.0
once by hand; later versions announce themselves.

**Requirements:** Windows 10 or 11 (64-bit) and Microsoft Edge. Optional scanning tools (nmap, ZAP,
the browser engine and others) are installed later from **System & tools**.

Details, data locations, moving to another drive and uninstalling:
[packaging/desktop/README.md](packaging/desktop/README.md). How a release is published:
[Releasing an update](packaging/desktop/README.md#releasing-an-update).

## Getting started

1. Open **Testing Lab** to try the guided exercises and the local Acme Office storefront.
2. For an authorized assessment, open **Engagements & scope**, record the permission and scope, activate
   the engagement and run a website checkup. Optional tools are installed from **System & tools**, each
   verified against a pinned SHA-256 hash.
3. Prove the issues, record fixes with **Check fixes**, and export a signed report from
   **Findings & reports**.

The [Terraform runbook](deployment/aws/README.md) covers the private AWS deployment.

## Review API traffic captured in ZAP

In an active engagement, open **Import findings, review traffic, or review a Terraform plan**. Choose
**OWASP ZAP findings** for a Traditional JSON or XML alert report. For traffic, export your recorded
messages as HAR with ZAP's [Import/Export add-on](https://www.zaproxy.org/docs/desktop/addons/import-export/)
and choose **HAR traffic coverage**. Vedette groups in-scope records by method, origin and URL path; it
excludes headers, query strings, bodies and credentials. Attach an OpenAPI 3 JSON file to see which
documented operations were exercised, and save a snapshot to compare captures over time or include the
coverage in a retest letter.

## Run from source

Needs Python 3.13 and Node 22. In PowerShell, from the repository root:

```powershell
py -3.13 -m venv backend\.venv
backend\.venv\Scripts\python -m pip install -e "backend[dev,toolkit]"
npm --prefix frontend install
```

Start the API, which serves http://127.0.0.1:8787:

```powershell
backend\.venv\Scripts\python -m vedette.main
```

In a second terminal, start the UI dev server at http://127.0.0.1:5173. It forwards requests to the API
and adds the session token itself, so the browser never holds it:

```powershell
npm --prefix frontend run dev
```

## Tests

```powershell
cd backend; .venv\Scripts\python -m pytest -q
npm --prefix frontend run build
```

Tests use loopback fixtures only and never contact a public host. The **Platform tests** workflow runs
both on every pull request.

## Architecture

The UI talks only to the local API on 127.0.0.1, which requires a per-installation token and refuses
requests from other websites. The API holds the scope gate, the job engine, the tool adapters, the
proof checks and the report signer; data lives in a local SQLite database changed only through
migrations. See [ARCHITECTURE.md](ARCHITECTURE.md).

The earlier Tkinter app was removed from this repository; git history keeps it.
