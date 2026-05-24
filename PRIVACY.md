# Privacy Policy — CSES to GitHub Pusher

**Last updated:** May 2026

## Overview

CSES to GitHub Pusher ("the Extension") is a Chrome browser extension that automatically pushes accepted CSES Problem Set submissions to a user-specified GitHub repository. This policy explains what data is collected, how it is used, and the rights users have over their data.

## Data Collected

The Extension collects and stores the following information locally in the user's browser via Chrome's built-in storage API (`chrome.storage.local`):

- **GitHub Username** — used to identify the target repository owner.
- **GitHub Repository Name** — used to determine where submissions are pushed.
- **GitHub Personal Access Token (PAT)** — used to authenticate requests to the GitHub REST API.

No other personal data is collected.

## How Data Is Used

The stored credentials are used solely to perform the Extension's single purpose: pushing accepted CSES solution files to the user's GitHub repository via the official GitHub REST API (`https://api.github.com`).

The Extension does **not**:
- Transmit any data to any server other than the official GitHub API (`https://api.github.com`).
- Share, sell, or transfer user data to any third party.
- Use data for advertising, analytics, or any purpose unrelated to pushing code to GitHub.
- Track browsing history or activity outside of CSES result pages (`https://cses.fi/*`).

## Data Storage and Security

All credentials are stored locally within the user's own browser using Chrome's secure storage. They are never sent to or stored on any external server controlled by the Extension developer.

## User Control

Users have full control over their data at all times:
- Credentials can be updated or deleted at any time through the Extension's settings popup.
- Uninstalling the Extension removes all locally stored data.

## Third-Party Services

The Extension communicates exclusively with:
- **GitHub REST API** (`https://api.github.com`) — to push files to the user's repository. GitHub's own [Privacy Policy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies to all interactions with their service.
- **CSES.fi** (`https://cses.fi`) — to read submission results from pages the user has already navigated to.

## Changes to This Policy

If this policy is updated, the updated version will be committed to this repository with a revised "Last updated" date.

## Contact

This Extension is open-source. For questions or concerns, please open an issue at:
[https://github.com/Adi-1805/CSES-to-GitHub-Pusher/issues](https://github.com/Adi-1805/CSES-to-GitHub-Pusher/issues)
