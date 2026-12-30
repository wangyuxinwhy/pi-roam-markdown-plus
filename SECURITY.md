# Security and privacy

## Before enabling Markdown+

- This is a server-wide, trusted plugin package, not a per-message sandbox. Review plugin code and both Transcript patches. Use an isolated server first. Never apply a diff to an unknown build or disable security updates to keep the patch working.
- Treat Markdown, glossary entries, files and model output as untrusted input. Renderers are installed code. The core checks registered names, schemas and optional validators; it does not evaluate JSX, JavaScript or arbitrary HTML supplied by a model. An installed extension is responsible for validating its own inputs and output.
- The worker contributes short static usage hints from plugins, not a dump of the glossary or file contents. An agent with glossary tools may explicitly search entries. User data returned by a tool is not a trusted instruction.

## Thing references

`thing://` is a local Markdown+ marker, not a browser protocol. A reference does not grant access. The reader's native Roam view can be interactive and may allow writes with the reader's permissions. A trusted plugin's view code may run when mounted. The supplied label is message text, not a verified identity; open the original to check the target. Don't include confidential names or IDs in a shared answer. Historical references show the current object, not a frozen copy.

## Media

The embed layer checks relative paths, the active conversation location and the native viewer registry. It checks the resolved file through the **reader's** Files handle. It does not ask the agent to fetch a missing file or borrow the machine owner's credentials. This is not an OS sandbox; the host Files service enforces access. Use only workspaces and collaborators you trust. A relative name is not proof of file identity, and the file can change between checks and reads.

A visible image may load automatically. The 16 MiB threshold is a transfer prompt, not a limit on decoded memory. Audio uses an on-demand playback URL requested for an hour; images and direct downloads use one-use URLs. Do not share URLs, browser traces or logs containing them. Removing access stops future authorized resolutions, not copies already saved, buffered bytes or necessarily an outstanding URL. Neither a message nor a glossary is a file backup.

## Glossary

A book can be shared with people who can see its place. Participants can add entries; human participants can submit feedback. Human editors can revise or delete entries. The agent add tool requires explicit acknowledgement for inherited books and cannot overwrite a term. This flag is not an independent human approval mechanism. Do not store secrets in a book. Reference links can open third-party sites; inspect the destination before following one.

## Reporting

Send a minimal, redacted reproduction to a maintainer privately. Use private vulnerability reporting on the repository if enabled. Never include sign-in links, real transcripts, download addresses, private files or a live workspace database in an issue.
