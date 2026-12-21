<img src="assets/header.svg" width="100%" alt="Vedette — Prove it. Fix it. Prove the fix. Local-first security for Windows.">

**Vedette is a local-first Windows workspace for security assessment and reporting.** Keep the approved scope, findings and evidence together. When a client asks what changed after a fix, you can show the original finding, the retest result and what still needs attention.

[View a sample report](website/report@2x.webp) · [Explore the workspace](#inside-vedette) · [Compare plans](#plans) · [Read the licence](website/EULA.txt)

> **Availability**
> Public downloads are currently unavailable. You can explore the screenshots and sample report here without installing Vedette. This repository contains the public website and release information.

## Inside Vedette

**Start with the project overview.** Scout summarizes what changed since your last report. Review the work still in progress and see which findings need a decision.

[![Vedette Overview with a project summary and Scout’s briefing](website/overview.png)](website/overview@2x.webp)

**Keep the review connected to the report.** Record who approved the work, which systems are covered and when the authorization applies. Review findings by severity and status, then compare them with earlier results. A retest letter gives the client a focused update without making them reread the entire assessment.

| [Engagements and scope](website/scope@2x.webp) | [Findings and reports](website/review@2x.webp) |
| --- | --- |
| [![Engagement records and authorization details](website/scope.png)](website/scope@2x.webp) | [![Findings organized by severity and review status](website/review.png)](website/review@2x.webp) |

## What a client sees

[![Sample report with five issues on one system, one high, one medium and three low](assets/report-summary.svg)](website/report@2x.webp)

In the [sample assessment](website/report@2x.webp), five issues were reported. Only one was confirmed. That distinction matters when a team decides what to fix first. The summary also names two checks with incomplete or missing results, so the reader can see where coverage ends.

**Report Studio** brings the plain-language summary, technical evidence and fix plan into one document. Preview the client’s copy before exporting it.

[![Report Studio showing the report editor and document preview](website/studio.png)](website/studio@2x.webp)

## Plans

| Plan | Designed for | Included |
| --- | --- | --- |
| **Scout** | Individual projects | One active engagement, one recorded login per engagement, one scan at a time, HTML reports, recovery and audit history. Free for individual use. |
| **Pro** | Independent consultants | Scout features with unlimited engagements and recorded logins, Workbench, imports, integrations and retests. Includes PDF and Word reports, custom logos and colours, fix plans, CVSS scores and retest letters. |
| **Team** | Firms delivering client work | Pro features plus white-label reports, document signatures, scheduling, CI, signed webhooks, findings exports and audit exports in CSV or JSON Lines. |

Pro reports keep the Vedette mark. Team can remove it when you set your own branding. Shared seats are currently unavailable.

## Windows and data storage

- **Requirements** — Windows 10 or 11 (64-bit) with Microsoft Edge. The installer includes Python and installs for your Windows account.
- **Project data** — Vedette stores engagement data on your computer. You choose when to export or share a report. Optional integrations can send data to services you configure.
- **Existing installations** — Open **System → Updates** to check for updates. Manage a Pro or Team licence under **System → Licence**.

Only assess systems you own or have explicit written permission to test. Record the approved scope and time window for each engagement. See the [Vedette licence agreement](website/EULA.txt) for terms of use.
