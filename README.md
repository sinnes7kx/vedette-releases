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
  <a href="#new-in-29">New in 2.9</a> &nbsp;·&nbsp;
  <a href="website/Report2.png">Sample report</a> &nbsp;·&nbsp;
  <a href="#plans">Plans</a> &nbsp;·&nbsp;
  <a href="website/EULA.txt">Licence</a>
</p>

> [!IMPORTANT]
> **Public downloads are currently unavailable.** You can explore the screenshots and the sample report here without installing Vedette.

## Inside Vedette

- **Scope.** Record who approved the work, which systems it covers and when. Vedette checks that scope before it contacts a target.
- **Test.** Capture and replay HTTP traffic, run scans, or draw a routine once and run it again.
- **Prove.** Each finding shows whether a tool detected it or Vedette verified it with stored evidence.
- **Recover.** Before a write test changes a value, Vedette saves the original. It then puts it back and checks the result.
- **Report.** Give the client a clear report. After the fix, send a retest letter that shows what changed.

<a href="website/shots/fortify-shield.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/fortify-shield-light.webp"><img src="website/shots/fortify-shield.webp" width="100%" alt="Fortify: a site inside four walls. A cross-site scripting attack is stopped by the Safe output shield."></picture></a>

<p align="center"><sub><strong>Fortify.</strong> Watch an attack get in, then find the shield that stops it. It is a drawing: a stone only turns green after Vedette has checked the real fix.</sub></p>

<table>
  <tr>
    <td width="50%"><a href="website/shots/site-map.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/site-map-light.webp"><img src="website/shots/site-map.webp" alt="Site map of a practice shop, red where a problem was found and green where pages are tested"></picture></a></td>
    <td width="50%"><a href="website/shots/proxy.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/proxy-light.webp"><img src="website/shots/proxy.webp" alt="Proxy with the HTTP history above and the selected request and response below"></picture></a></td>
  </tr>
  <tr>
    <td align="center"><sub><strong>Site map.</strong> Red has a problem, green is tested.</sub></td>
    <td align="center"><sub><strong>Proxy.</strong> Every request beside its response.</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="website/shots/findings.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/findings-light.webp"><img src="website/shots/findings.webp" alt="An opened finding with what was observed, what was checked and how to fix it"></picture></a></td>
    <td width="50%"><a href="website/shots/workbench.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/workbench-light.webp"><img src="website/shots/workbench.webp" alt="Workbench with a weekly test drawn as connected boxes, from schedule and logins to scans, proof and report"></picture></a></td>
  </tr>
  <tr>
    <td align="center"><sub><strong>Findings.</strong> Review and proof, tracked separately.</sub></td>
    <td align="center"><sub><strong>Workbench</strong> (Pro and Team). A weekly test as one flow.</sub></td>
  </tr>
</table>

<p align="center"><sub>Screenshots show a practice shop, and a few details are newer than the current version. Select one to enlarge it.</sub></p>

## New in 2.9

- **Fortify.** Your site stands inside four walls, and each kind of problem a scan found is a stone. See the attack, find the shield that stops it, then follow the steps to fix it for real.
- **Learn the attacks.** Seven short lessons, easiest first. Each shows an attack from start to finish and what would have stopped it.
- **Crack a website.** Two made-up shops with 14 goals and hints when you want them. They run only on your PC.
- **A curl terminal in the Proxy.** Type a curl command and read the answer below it. Every request is checked against your scope first.
- **Only test through my VPN (optional).** If the VPN drops, tests of internet sites stop, and a scan that was cut off says so.
- **A site map you can arrange.** Drag folders and pages where you want them, and write notes on them.
- **Light mode.** One button switches between light and dark, and Vedette remembers your choice.

## What a client sees

<a href="website/Report2.png"><img src="assets/report-summary.svg" width="100%" alt="Sample report: six issues, three with stored proof. One critical, three high, one medium and one low."></a>

The [sample report](website/Report2.png) covers a fictional practice site. It starts with what to fix first, explains the results in plain language and says what was not tested. Three issues have stored proof. A tool detected the other three, and the report labels them as not proven.

<a href="website/shots/report.webp"><picture><source media="(prefers-color-scheme: light)" srcset="website/shots/report-light.webp"><img src="website/shots/report.webp" width="100%" alt="Report Studio with document settings on the left and a live preview of the report on the right"></picture></a>

<p align="center"><sub><strong>Report Studio.</strong> Document settings beside a live preview.</sub></p>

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
