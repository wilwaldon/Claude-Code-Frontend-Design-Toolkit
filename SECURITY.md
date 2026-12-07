# Security

## What DesignKit is, in security terms

DesignKit is a set of markdown instruction files and two JSON manifests. It contains no executable code.

| Property | Status | Enforced by |
|---|---|---|
| Executable code in the plugin | None. Only `.md`, `plugin.json` and `LICENSE` ship. | `scripts/validate.mjs` |
| Hooks, agents, commands, MCP servers, binaries | None | `scripts/validate.mjs` |
| Network access by the plugin | None of its own, and none needed. Skills contain no instructions to download or install. One optional action exists: when setting up a new page or site, the skill asks where the photographs come from, and only if the user chooses it does Claude search Unsplash for placeholder photographs, using a web tool the session already has and that the user's own permissions govern. It never searches unasked, and a refused search is final. | `scripts/validate.mjs` for install and download instructions and for URLs. The search rule is skill text and is checked by reading it. |
| Network access by pages it builds | Pages may load placeholder photographs from `images.unsplash.com` or `picsum.photos` when the project has no images. Skills tell Claude to mark them, list them in the report and say that the page loads from a third-party host. No other host may appear in a skill. | `scripts/validate.mjs` |
| Telemetry or analytics | None | Design, and validator checks |
| Credentials, API keys, accounts | None required or requested | Design |
| Hidden or encoded instructions | None. No HTML comments, invisible characters or encoded blobs. | `scripts/validate.mjs` |
| Third-party content | Text adapted from three permissively licensed projects in one skill, with notices. No third-party code, assets or data. | `scripts/research/check-originality.mjs` with an allow-list, ATTRIBUTIONS.md |
| Data collected | None. The plugin has no way to collect or send anything. | Design |

The repository's `scripts/` and `benchmarks/` directories contain development tooling. They are not part of the installed plugin. They use only Node built-ins and make no network requests, except `scripts/research/clone-upstreams.sh`, which runs `git clone` against the public repositories listed in `research/sources.txt`.

## What the skills ask Claude to do

Skills are instructions, so their effect depends on what Claude is permitted to do in a session. DesignKit skills ask Claude to:

- Read project files to detect the stack and existing design decisions.
- Write and edit frontend code in the user's project, as the user requested.
- Offer to create or update `.designkit/context.md` (or an existing `DESIGN.md`) in the user's project. Skills instruct Claude to ask first.
- Use a browser or preview tool that is already available in the session to view pages and run read-only measurement scripts in the page.

Skills do not ask Claude to install software, start services the project does not define, change version control state, access anything outside the project, or send data anywhere. The measurement snippets in `visual-qa` read layout and style values from the page and return them. They do not modify the page or make requests.

Your Claude permission settings remain in control of every action. DesignKit does not ask for and cannot grant any permission.

## Supply chain

- The plugin has no dependencies.
- Upstream projects studied during research are never vendored, installed or executed. They are cloned by `scripts/research/clone-upstreams.sh` into a directory outside this repository with hooks disabled, submodules skipped and symlinks turned off, and are only read as text.
- Research found that several upstream projects ship installers piped to a shell, auto-updating binaries, hooks that run on every prompt, or telemetry enabled by default (see `research/findings/inventory.md`). DesignKit's skill-only design is a response to that.
- Releases will be tagged commits. Install from a tag or a commit you have reviewed.

## Reviewing the plugin yourself

Everything that affects Claude's behavior is plain text under `plugins/designkit/`. To check it:

```text
node scripts/validate.mjs
claude plugin validate ./plugins/designkit
```

The first command fails if any file contains a URL, an install instruction, an HTML comment, an invisible character, a non-markdown file, or a frontmatter field outside the portable set.

## Reporting a vulnerability

Report privately through GitHub: the repository's Security tab, then "Report a vulnerability". If that is unavailable, open an issue that says a private report is needed, without details.

In scope: instructions in a skill that could cause Claude to take a harmful or unrequested action, content that violates the properties in the table above, and flaws in the validation scripts that would let such content through.

Please include the file and lines, what the instruction could cause, and the surface where you observed it. Expect an acknowledgement within seven days. This is a volunteer-maintained project with no bounty program.

## Supported versions

Before 1.0, only the latest version receives fixes.
