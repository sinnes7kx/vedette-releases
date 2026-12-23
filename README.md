<p align="center">
  <a href="https://sinnes7kx.github.io/vedette-releases/"><img src="assets/header.svg" width="100%" alt="Vedette. Prove it. Fix it. Prove the fix. Local-first security for Windows."></a>
</p>

<p align="center">
  <strong>A Windows workspace for authorized security testing.</strong><br>
  Scope, testing, proof, recovery and client reports in one place, stored on your own PC.
</p>

<p align="center">
  <a href="https://sinnes7kx.github.io/vedette-releases/"><img src="assets/website-button.svg" height="52" alt="Visit the Vedette website"></a>
</p>

<p align="center">
  <a href="#inside-vedette">Tour</a> &nbsp;·&nbsp;
  <a href="#new-in-280">New in 2.8.0</a> &nbsp;·&nbsp;
  <a href="website/Report2.png">Sample report</a> &nbsp;·&nbsp;
  <a href="#plans">Plans</a> &nbsp;·&nbsp;
  <a href="website/EULA.txt">Licence</a>
</p>

> [!IMPORTANT]
> **Public downloads are currently unavailable,** including version 2.8.0. You can explore the screenshots and the sample report here without installing Vedette.

## Inside Vedette

- **Scope.** Record who approved the work, which systems it covers and when. Vedette checks that scope before it contacts a target.
- **Test.** Capture and replay HTTP traffic, run scans, or draw a routine once and run it again.
- **Prove.** Each finding shows whether a tool detected it or Vedette verified it with stored evidence.
- **Recover.** Before a write test changes a value, Vedette saves the original. It then puts it back and checks the result.
- **Report.** Give the client a clear report. After the fix, send a retest letter that shows what changed.

<a href="website/pipelines.png"><img src="website/pipelines.png" width="100%" alt="Workbench with a weekly test drawn as connected boxes, from schedule and logins to scans, proof and report"></a>

<p align="center"><sub><strong>Workbench</strong> (Pro and Team). A weekly test as one flow: crawl, scan, prove, compare with the last run, report.</sub></p>

<table>
  <tr>
    <td width="50%"><a href="website/proxy2.png"><img src="website/proxy2.png" alt="Proxy with the HTTP history above and the selected request and response below"></a></td>
    <td width="50%"><a href="website/findings.png"><img src="website/findings.png" alt="Findings listed by severity, each with a review label and a detected or verified label"></a></td>
  </tr>
  <tr>
    <td align="center"><sub><strong>Proxy.</strong> Every request beside its response.</sub></td>
    <td align="center"><sub><strong>Findings.</strong> Review and proof, tracked separately.</sub></td>
  </tr>
</table>

<p align="center"><sub>Screenshots show earlier versions and practice sites. Select one to enlarge it.</sub></p>

## New in 2.8.0

- **A map of the site.** See the pages in your HTTP history from site to folder to page: red has problems, green is tested, gray is not tested yet. Save an area to return to it in one click.
- **Scout sets up the next step.** Scout suggests what to try from what you have recorded. One click fills in the target, tool and payloads, and you decide when to start.
- **Scans, site by site.** Each site has one line with its latest run and worst result. While a scan runs, watch the requests Vedette sends and the answers that come back.
- **Lessons in a terminal.** The Testing Lab plays an attack beside the server’s code and log, first on the weak version, then on the fixed one. Then you type it yourself. The shop is made up, and nothing you type is run or sent.
- **Snapshots in Recovery.** Copy your Vedette data with one button and go back to it later. Saved map areas are not included.
- **curl, in and out.** Copy a request as curl, or paste a curl command into Repeater. Vedette reads the command without running it.

## What a client sees

<a href="website/Report2.png"><img src="assets/report-summary.svg" width="100%" alt="Sample report: six issues, three with stored proof. One critical, three high, one medium and one low."></a>

The [sample report](website/Report2.png) covers a fictional practice site. It starts with what to fix first, explains the results in plain language and says what was not tested. Three issues have stored proof. A tool detected the other three, and the report labels them as not proven.

<a href="website/scope2.png"><img src="website/scope2.png" width="100%" alt="Report Studio with document settings on the left and a live preview of three attack paths on the right"></a>

<p align="center"><sub><strong>Report Studio.</strong> Solid lines are proven steps. Dashed lines are possible, not demonstrated.</sub></p>

## Plans

**Scout** is free for individual projects. **Pro** is for independent consultants. **Team** is for firms delivering client work.

| | Scout | Pro | Team |
| :-- | :-: | :-: | :-: |
| Active engagements | 1 | No limit | No limit |
| Recorded logins per engagement | 1 | No limit | No limit |
| Scans at a time | 1 | No limit | No limit |
| Recovery and audit history | ✓ | ✓ | ✓ |
| HTML reports | ✓ | ✓ | ✓ |
| PDF and Word reports, your logo and colours | – | ✓ | ✓ |
| Workbench, imports and integrations | – | ✓ | ✓ |
| Retests and retest letters | – | ✓ | ✓ |
| Fix plans and CVSS scores | – | ✓ | ✓ |
| White-label reports and document signatures | – | – | ✓ |
| Scheduling, CI and signed webhooks | – | – | ✓ |
| Findings exports, audit exports in CSV or JSON Lines | – | – | ✓ |

Pro reports keep the Vedette mark; Team can remove it when you set your own branding. Shared seats are currently unavailable.

## Requirements and your data

- **Windows 10 or 11 (64-bit) with Microsoft Edge.** The installer includes Python and installs for your Windows account.
- **Your work is stored on your computer.** You choose when to export or share a report. Optional integrations can send data to services you configure.
- **Already installed?** Check for updates under **System → Updates**. Manage a Pro or Team licence under **System → Licence**.

## Authorized use only

Only assess systems you own or have explicit written permission to test. Record the approved scope and time window for each engagement. The [Vedette licence agreement](website/EULA.txt) sets the terms of use.
