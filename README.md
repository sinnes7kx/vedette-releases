# Vedette

Vedette is a Windows desktop app for **authorized** security testing of websites and networks. It scans
the systems you're allowed to test, **proves** what it finds with harmless, read-only checks, and makes
fixes provable with a retest and a report.

This repository only publishes the installers. The source code is private.

**[Download the latest version](https://github.com/sinnes7kx/vedette-releases/releases/latest)**

## Install

1. Download `Vedette-Setup.exe` from the [latest release](https://github.com/sinnes7kx/vedette-releases/releases/latest).
   If your browser blocks the .exe, download `Vedette-Setup-X.Y.Z.zip` instead and extract it: the
   installer inside is the same file.
2. Optional: check that the file is intact. The SHA-256 is in the release notes. In PowerShell:

   ```powershell
   Get-FileHash .\Vedette-Setup.exe -Algorithm SHA256
   ```

3. Run the installer and accept the licence agreement. It installs for your Windows account only and
   needs no administrator rights.
   - The installer isn't code-signed yet, so Windows SmartScreen may warn you. Choose **More info → Run
     anyway**.
4. Open **Vedette** from the Start menu.

**Requirements:** Windows 10 or 11 (64-bit) and Microsoft Edge. Everything else is included. Optional
scanning tools (such as nmap, OWASP ZAP and the browser engine) can be installed later from **System &
tools** inside Vedette.

## Updates

Vedette checks this page once an hour and shows **"vX.Y.Z available"** in its sidebar when there's a new
version. Download that installer and run it over your current installation. Your projects, engagements,
recorded logins and settings are kept.

Updating from 0.2.x: those versions don't check this page, so install 0.3.0 by hand once. Later versions
announce themselves.

## Uninstall

Windows **Settings → Apps → Vedette → Uninstall**. You'll be asked whether to delete your data too; the
default is to keep it.

| Folder | What's in it |
| --- | --- |
| `%LOCALAPPDATA%\Programs\Vedette` | The program |
| `%LOCALAPPDATA%\Sentinel` | Your data: database, settings, installed scanning tools and logs |

## Authorized use only

Use Vedette only on systems you own or have explicit, written permission to test, within the scope and
time of that permission. Vedette enforces this inside the app. Every test runs under an engagement
that names who authorized it, what's in scope and for how long. Anything outside that scope is refused.

## Licence

Vedette is proprietary software. Copyright © 2026 Daniel Lindesjö. All rights reserved. Use is governed by
the licence agreement shown by the installer. Third-party components that Vedette uses or installs keep
their own licences.

## Problems

Report problems in this repository's **Issues** tab. Include the Vedette version (shown in the sidebar)
and what you were doing. Don't include passwords, session values or details of the systems you tested.
