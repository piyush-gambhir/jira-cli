# Jira CLI

A fast, scriptable command-line interface for **Jira** — Cloud and Server/Data Center — over the
REST API. Manage issues, JQL search, transitions, comments, worklogs, attachments, links, boards
and sprints from your terminal.

Designed for both human operators and coding agents. All list/get commands support `-o json` and
`-o yaml` for machine-readable output.

[![Go Version](https://img.shields.io/github/go-mod/go-version/piyush-gambhir/jira-cli)](https://go.dev/)
[![Release](https://img.shields.io/github/v/release/piyush-gambhir/jira-cli)](https://github.com/piyush-gambhir/jira-cli/releases)
[![License](https://img.shields.io/github/license/piyush-gambhir/jira-cli)](LICENSE)
[![CI](https://github.com/piyush-gambhir/jira-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/piyush-gambhir/jira-cli/actions/workflows/ci.yml)

> Independent open-source wrapper over the Jira REST API. Not affiliated with Atlassian and unrelated
> to Atlassian's official `acli`.

## Features

- **Every auth method** — Cloud API token (default), scoped API token, OAuth 2.0 (3LO) browser login
  with auto-refresh, Server/DC personal access token, and username/password. See [docs/CREDENTIALS.md](docs/CREDENTIALS.md).
- **Issues** — JQL search, list, get, create, edit, delete, assign, transition.
- **Around issues** — comments, worklogs, attachments (upload/download), links, watchers, votes.
- **Projects, users, fields** and **Agile** boards / sprints / epics.
- **ADF-aware**: on Cloud, descriptions and comments are sent as Atlassian Document Format (`--markdown`
  supported); on Server/DC they are sent as wiki-markup strings.
- **Agent-friendly** — `-o json|yaml`, `--read-only` safety mode, duplicate-safe issue creation,
  `--no-input`, env-var config, clean stdout/stderr separation, automatic rate-limit (429) backoff.
- **Cross-platform** — macOS, Linux, Windows (amd64 and arm64). Multiple named profiles.

## Installation

### Install script (recommended — no Go required)

Installs the latest prebuilt binary for your OS/arch:

```bash
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/jira-cli/main/install.sh | sh
```

Pin a version or change the install directory:

```bash
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/jira-cli/main/install.sh | VERSION=0.1.1 sh
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/jira-cli/main/install.sh | INSTALL_DIR=~/.local/bin sh
```

### Download a release manually

Prebuilt binaries for every platform are attached to each
[GitHub Release](https://github.com/piyush-gambhir/jira-cli/releases). Download the archive for your
OS/arch, extract, and put `jira` on your `PATH`:

```bash
# example (macOS arm64) — adjust the version/asset name
curl -sSfL https://github.com/piyush-gambhir/jira-cli/releases/latest/download/jira-cli_darwin_arm64.tar.gz | tar xz
sudo mv jira /usr/local/bin/
```

Assets are named `jira-cli_<os>_<arch>.tar.gz` (lowercase), where `<os>` is `darwin` or `linux` and
`<arch>` is `amd64` or `arm64` (Windows ships as `jira-cli_windows_amd64.zip`).

### Alternative (build from source, requires Go)

Requires the Go 1.27.4+ (Go 1.27.4 recommended) toolchain. The CLI lives in the [`cli-go/`](cli-go) directory of this
monorepo (the marketing site and docs live in [`web/`](web)).

```bash
git clone https://github.com/piyush-gambhir/jira-cli.git
cd jira-cli/cli-go
make install          # builds and installs `jira` to $GOBIN / $GOPATH/bin
```

The binary is `jira`.

### Updating

`jira update` installs the latest release in place on macOS, Linux, and Windows. It downloads the
archive for your OS/arch, verifies its SHA-256 against the release's `checksums.txt`, and atomically
replaces the running binary (on Windows the old `jira.exe` is renamed to `jira.exe.old` and deleted on a
later run). In a terminal it asks `Update now? [Y/n]`; pass `--yes` in scripts and under `--no-input`.

```bash
jira update --check            # current vs latest version; add -o json for scripts
jira update                    # install the latest release
```

If the binary's directory is not writable, nothing changes: re-run with `sudo jira update`, or reinstall
with the install script into a directory you own (`INSTALL_DIR=~/.local/bin`). A binary built from source
into a Go bin directory (`make install`) is not replaced: run `git pull && make install` in your
`jira-cli/cli-go` checkout instead. `--read-only` blocks installing, but not `--check`.

In an interactive terminal, jira checks GitHub for a new release at most once a day in the background
and, when there is one, prints a notice on stderr after the command's output (at most once a day per
version). Only the command that starts the day's check can wait for it, for at most one second:

```
A new version of jira is available: v0.1.10 -> v0.1.11
Update with: jira update
Release notes: https://github.com/piyush-gambhir/jira-cli/releases/tag/v0.1.11
```

The check never runs (no network, no output) when stderr is not a terminal, when `CI` is set, with
`--quiet` or `JIRA_QUIET`, or for `update`, `version`, `completion`, and `help`. Turn it off with
`JIRA_NO_UPDATE_NOTIFIER=1` or `NO_UPDATE_NOTIFIER=1`.

## Quick start

```bash
# 1. Authenticate — an API token is the simplest setup (prompts for site, email, token)
jira auth login --type api_token
#    or non-interactively / in CI (no login needed; uses the API token):
export JIRA_SITE=https://acme.atlassian.net JIRA_EMAIL=me@acme.com JIRA_TOKEN=xxxx

# 2. Confirm
jira whoami
jira status

# 3. Work
jira issue search "assignee = currentUser() AND statusCategory != Done" -o json
jira issue create -p ABC --type Task --summary "Set up CI" -d "Details here"
jira issue transition ABC-123 "In Progress"
jira issue comment ABC-123 --body "On it"
```

`issue create` is safe to rerun: an exact type/summary/parent match created by
the current user in the same project within 10 minutes is reused. Pass
`--allow-duplicate` when another identical issue is intentional.

## Authentication methods

| `--type`  | Deployment   | Credential            |
|-----------|--------------|-----------------------|
| `oauth2` (default) | Cloud | OAuth 2.0 3LO browser login (requires your app client ID and secret) |
| `api_token` | Cloud      | email + API token (no app needed) |
| `scoped`  | Cloud        | email + scoped token (api.atlassian.com gateway) |
| `pat`     | Server/DC    | bearer personal access token |
| `basic`   | Server/DC    | username + password |

```bash
jira auth login --type pat --site https://jira.company.com --token "$PAT"
jira auth login --type oauth2 --client-id "$ID" --client-secret "$SECRET" --scope-preset admin
jira auth list   ;   jira auth use staging   ;   jira auth logout --name staging
```

OAuth scopes are selectable: `--scope-preset read|write|admin|all` (or an interactive picker), plus
granular `--scope`. See [docs/CREDENTIALS.md](docs/CREDENTIALS.md).

On Server/DC, users are identified by username (`id:<username>`) instead of accountId, and
`--markdown` is not available. These commands use Data Center endpoints instead: `filter favourite|unfavourite` and `filter update --favourite` (through `/rest/api/1.0/filters/{id}/favourite`), `group list` (the group picker, which Jira caps at `jira.ajax.autocomplete.limit`, 20 by default), `dashboard search` (pages through every dashboard and matches names locally), `issuetype list --project` (the project's issue types), `issue changelog` (the issue read with `expand=changelog`), `project archive|restore` (needs a Data Center license), and `user list` (`/rest/api/2/user/list`, in Data Center 11.0 and recent 10.3 LTS releases; on older versions use `user search`). These are Cloud only and fail before sending any request: `filter list|search`, `group members --group-id`, `label list`, `jql parse`, `permission permitted-projects`, `webhook` (Server/DC webhooks are admin settings under Administration > System > WebHooks), `user bulk`, and `project delete --enable-undo`.

### For end users

Everyone authenticates to **their own** Jira account. For OAuth, register a 3LO app and pass its
client ID and secret; these credentials are stored only in your local protected config. For the
simplest setup, run `jira auth login --type api_token` and paste a token from id.atlassian.com.

## Output

`-o table` (default), `-o json`, `-o yaml` (same keys and values as JSON). Informational messages go
to stderr; data goes to stdout, so `jira ... -o json | jq` is always safe. With `-o json`, errors are a
JSON object on stderr (`{"error": ..., "status_code": ...}`), including usage errors.
`jira commands resolve -- <arguments>` uses the real parser offline and always returns JSON describing the command, effect, flags, and positional arguments without running it.

## For agents and scripts

- `-o json` / `-o yaml` on every list/get; data on stdout, messages on stderr; errors as
  `{"error": ..., "status_code": ...}` JSON under `-o json`, exit code 1.
- `--read-only` (or `read_only: true` in the profile, or `JIRA_READ_ONLY=1`) blocks every write before
  a request is sent.
- `--no-input` (or `JIRA_NO_INPUT=1`) never prompts; destructive commands then need `--yes`.
- `issue create` is duplicate-safe for 10 minutes, so retries don't create a second issue.
- `jira commands resolve -- <args>` says whether a command line would read or write, without running it.
- `jira report-bug --title "what broke"` files a scrubbed, public GitHub issue (with the last failed
  command attached) so agents can report CLI bugs as they hit them. Preview with `--dry-run`; turn it
  off with `NO_BUG_REPORTS=1` (all CLIs) or `JIRA_NO_BUG_REPORTS=1`.
- Agent skill: [jira/SKILL.md](jira/SKILL.md). LLM manual: [docs/llms.txt](docs/llms.txt).

## Documentation

- [CLAUDE.md](CLAUDE.md) — complete command guide and workflows
- [jira/references/commands.md](jira/references/commands.md) — full command/flag reference
- [docs/CREDENTIALS.md](docs/CREDENTIALS.md) — all authentication methods, in depth
- [docs/llms.txt](docs/llms.txt) — machine-readable manual for LLMs and agents
- [jira/SKILL.md](jira/SKILL.md) — agent skill
- [SECURITY.md](SECURITY.md) — reporting vulnerabilities, how credentials are stored
- API references: [issues](jira/references/issues-api.md),
  [search/JQL/projects/users](jira/references/search-jql-projects-users.md),
  [agile/ADF/conventions](jira/references/agile-adf-conventions.md)

## Releasing (maintainers)

Releases are built by [GoReleaser](https://goreleaser.com) via GitHub Actions on any `v*` tag — see
[`.github/workflows/release.yml`](.github/workflows/release.yml) and [`cli-go/.goreleaser.yaml`](cli-go/.goreleaser.yaml).

```bash
git tag -s v0.1.0 -m "v0.1.0"     # signed tag
git push origin v0.1.0            # -> CI builds cross-platform binaries + checksums and publishes a Release
```

Release binaries never embed OAuth client secrets. Users bring their own 3LO app credentials or use
an API token; a future zero-configuration OAuth experience should use a server-side authorization
broker so no reusable client secret is distributed in a public binary.

## Development

```bash
make build     # -> bin/jira
make test      # go test -race ./...
make vet
make fmt       # gofmt -s -w .
```

Commits and tags are **signed and required** — the repository enforces a "require signed commits" ruleset
on GitHub, and local config (`commit.gpgsign`, `tag.gpgsign`) signs by default. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

See [LICENSE](LICENSE).

## Compatibility and maintenance

See [build requirements and upstream API compatibility](docs/COMPATIBILITY.md) for the checked API baseline and dependency update workflow.
