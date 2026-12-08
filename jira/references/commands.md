# Jira CLI — Full Command Reference

Complete reference for every command, subcommand, flag, and argument in the `jira` CLI.

## Global Flags

Available on every command:

| Flag | Short | Description |
|---|---|---|
| `--output <format>` | `-o` | Output format: `table` (default), `json`, `yaml` |
| `--profile <name>` | | Configuration profile to use |
| `--site <url>` | `-s` | Jira site URL override |
| `--email <email>` | `-e` | Atlassian account email override (Cloud) |
| `--token <token>` | `-t` | API token / PAT override |
| `--user <name>` | `-u` | Username override (Server/DC basic auth) |
| `--api-version <v>` | | Platform REST version override: `3` (Cloud) or `2` (Server/DC) |
| `--insecure` | `-k` | Skip TLS certificate verification |
| `--no-color` | | Disable color output |
| `--verbose` | `-v` | Verbose HTTP logging to stderr |
| `--read-only` | | Block write operations (agent safety) |
| `--no-input` | | Disable interactive prompts (CI/agents) |
| `--quiet` | `-q` | Suppress informational output |

Configuration precedence: **flags > environment variables > config profile**. Env vars: `JIRA_SITE`,
`JIRA_EMAIL`, `JIRA_TOKEN`, `JIRA_USER`, `JIRA_PASSWORD`, `JIRA_AUTH_TYPE`, `JIRA_CLOUD_ID`,
`JIRA_API_VERSION`, `JIRA_INSECURE`, `JIRA_READ_ONLY`, `JIRA_OAUTH_CLIENT_ID`,
`JIRA_OAUTH_CLIENT_SECRET`, `JIRA_NO_INPUT`, `JIRA_QUIET`, `JIRA_NO_UPDATE_NOTIFIER` (or
`NO_UPDATE_NOTIFIER`; turns off the update notice).

Server/DC (API v2): users are identified by username (`id:<username>`), rich text is sent as Jira
wiki markup, and `--markdown` is rejected. These use Data Center endpoints instead: `filter favourite|unfavourite` and `filter update --favourite` (through `/rest/api/1.0/filters/{id}/favourite`), `group list` (the group picker, which Jira caps at `jira.ajax.autocomplete.limit`, 20 by default), `dashboard search` (pages through every dashboard and matches names locally), `issuetype list --project` (the project's issue types), `issue changelog` (the issue read with `expand=changelog`), `project archive|restore` (needs a Data Center license), and `user list` (`/rest/api/2/user/list`, in Data Center 11.0 and recent 10.3 LTS releases; on older versions use `user search`). Cloud only (they fail before sending any request): `filter list|search`, `group members --group-id`, `label list`, `jql parse`, `permission permitted-projects`, `webhook` (Server/DC webhooks are admin settings under Administration > System > WebHooks), `user bulk`, and `project delete --enable-undo`.

---

## auth

Manage authentication profiles. See `docs/CREDENTIALS.md` for the full auth reference.

### `jira auth login`
Authenticate and save a profile.

| Flag | Description |
|---|---|
| `--type` | `oauth2` (default, browser), `api_token`, `scoped`, `pat`, `basic` |
| `--name` | Profile name to save under (default `default`) |
| `--password` | Password (basic auth; prompted if omitted) |
| `--client-id`, `--client-secret` | OAuth 2.0 app credentials |
| `--scope-preset` | OAuth scope preset: `read`, `write` (default), `admin`, `all` (prompted if omitted) |
| `--scope` | Add an individual OAuth scope on top of the preset (repeatable) |
| `--scopes` | Raw space-separated scope override (wins over preset/`--scope`) |
| `--port` | OAuth loopback callback port (default 8765) |

OAuth scope presets: `read` (read user/work) · `write` (+ write work) · `admin` (+ manage projects &
configuration) · `all` (+ webhooks & data provider). `offline_access` is always added. The app's
Permissions in the developer console must include the requested scopes.

Site/email/token/user come from the global `--site/--email/--token/--user` flags or are prompted.

```bash
jira auth login
jira auth login --type pat --site https://jira.company.com --token "$PAT"
jira auth login --type scoped --site https://acme.atlassian.net --email me@acme.com --token "$TOK"
jira auth login --type oauth2 --client-id ABC --client-secret XYZ
```

### `jira auth list` (alias `ls`)
List configured profiles (current marked `*`). Columns: CURRENT, NAME, AUTH TYPE, SITE, ACCOUNT.

### `jira auth use <profile>`
Set the active profile.

### `jira auth logout [--name <profile>]`
Remove a profile (and its stored credentials). Defaults to the current profile.

---

## whoami
Show the authenticated user (`GET /myself`). Columns: ID (accountId; username on Server/DC), NAME, EMAIL,
ACTIVE, TIMEZONE.

## status
Show site connectivity + auth status (`serverInfo` + `myself`). Columns: SITE, VERSION, DEPLOYMENT,
AUTHENTICATED, USER. Exits non-zero if not authenticated.

## version
Print the CLI version (`jira version <v> (commit: <c>, built: <t>)`). Never uses the network; when a
release check from the last 24h is cached it adds `latest: <v>` and `update_available: true|false`.

## update
Install the latest GitHub release in place (macOS, Linux, Windows): downloads the archive for this
OS/arch, verifies its SHA-256 against `checksums.txt`, and atomically replaces the binary (on Windows the
old `jira.exe` becomes `jira.exe.old`, deleted on a later run). Asks `Update now? [Y/n]` when stdin is a
terminal.

| Flag | Short | Description |
|---|---|---|
| `--check` | | Only report current/latest/update available/release URL (bypasses the cache); exit 0 either way. `-o json` gives `current_version`, `latest_version`, `update_available`, `release_url`, `install_method` (`self` or `go`) |
| `--yes` | `-y` | Install without the prompt (required under `--no-input` or with a non-terminal stdin) |

An unwritable binary directory fails and keeps the old binary (re-run with `sudo`, or reinstall with the
install script into a writable dir). A binary in a Go bin dir (`make install`) is not replaced: it prints
`git pull && make install (in your jira-cli/cli-go checkout)`. `--read-only` blocks installing, not `--check`.

Update notice: in an interactive terminal, a once-a-day background check prints
`A new version of jira is available: v<current> -> v<latest>`, `Update with: jira update`, and the release
notes URL on stderr after a command's output, at most once a day per version. It is skipped (no network)
when stderr is not a terminal, `CI` is set, with `--quiet`/`JIRA_QUIET`, or with
`JIRA_NO_UPDATE_NOTIFIER=1` / `NO_UPDATE_NOTIFIER=1`.

---

## report-bug (aliases `bug`, `report`)

Report a bug in the CLI itself as a scrubbed, public GitHub issue on piyush-gambhir/jira-cli. Needs no Jira
login and works under `--read-only`. Files through the GitHub CLI (`gh`) when it is signed in (an open
report with the same title gets a comment instead), else prints a prefilled new-issue link. At most 5
reports a day.

| Flag | Description |
|---|---|
| `--title` | One line: what broke (required). No `-t`: that is the global `--token` |
| `-d, --description` | What you ran, what you expected, what happened instead |
| `--last` | Attach the last failed command even if it is older than 15 minutes |
| `--no-last` | Do not attach the last failed command |
| `--dry-run` | Show the report without filing it |

The last failed command is masked (only command words and flag names) and its error is scrubbed of
the values you typed, tokens, emails, URLs, hosts, IPs, ids, long numbers, issue keys, names and
quoted text. Turn reporting off with `NO_BUG_REPORTS=1` (all CLIs) or `JIRA_NO_BUG_REPORTS=1`:
nothing is recorded and `report-bug` refuses to file.

```bash
jira report-bug --title "issue create ignores --parent" -d "Created a subtask with --parent; it had no parent"
jira report-bug --title "crash on issue search" --dry-run
```

## issue (aliases `issues`, `i`)

### `jira issue list`
List issues using simple filters (builds a JQL query).

| Flag | Short | Description |
|---|---|---|
| `--project` | `-p` | Filter by project key |
| `--status` | | Filter by status name |
| `--assignee` | | Filter by assignee (email, name, `@me`, `id:<accountId>`) |
| `--mine` | | Only issues assigned to me |
| `--type` | | Filter by issue type |
| `--label` | | Filter by label |
| `--limit` | `-n` | Max issues (default 50; ignored with `--all`) |
| `--all` | | Fetch all matching issues (paginate) |
| `--fields` | | Comma-separated fields to request |

### `jira issue search [jql]`
Run a raw JQL query (positional or `--jql`). Cloud uses `/search/jql` (cursor); Server/DC uses classic search.

| Flag | Short | Description |
|---|---|---|
| `--jql` | `-j` | JQL query (or pass positionally) |
| `--limit` | `-n` | Max issues (default 50) |
| `--all` | | Fetch all matching issues |
| `--fields` | | Comma-separated fields |
| `--count` | | Return only the approximate match count |

### `jira issue get <key>`
Get an issue. `--fields` (CSV, default all), `--expand` (e.g. `renderedFields,changelog`).
Table mode prints a detail view; `-o json/yaml` returns the full raw issue.

### `jira issue create`  *(write)*
| Flag | Short | Description |
|---|---|---|
| `--project` | `-p` | Project key (required) |
| `--type` | | Issue type name (required) |
| `--summary` | | Summary (required) |
| `--description` | `-d` | Description text |
| `--markdown` | | Interpret `--description` as lightweight markdown |
| `--priority` | | Priority name |
| `--assignee` | `-a` | Assignee (email, name, `@me`, `id:<accountId>`) |
| `--label` | `-l` | Label (repeatable) |
| `--parent` | | Parent issue key (subtasks) |
| `--field` | | Extra field `name=value` (repeatable) |
| `--allow-duplicate` | | Bypass recent exact-match protection and always create |

By default, create is safe to rerun: it reuses an issue created by the current
user in the same project during the last 10 minutes when the issue type,
summary, and parent match exactly. The description may differ. Use
`--allow-duplicate` only when another identical issue is intentional.

### `jira issue edit <key>`  *(write)*
`--summary`, `--description`/`-d`, `--markdown`, `--priority`, `--assignee`/`-a`,
`--add-label` (repeatable), `--remove-label` (repeatable), `--no-notify`.

### `jira issue delete <key>`  *(write)*
`--delete-subtasks`, `--yes` (skip confirmation).

### `jira issue assign <key> --to <user>`  *(write)*
`--to` accepts email, name, `@me`, `id:<accountId>`, `default`, or `none`/`unassign`.

### `jira issue transitions <key>`
List available transitions (ID, NAME, → STATUS).

### `jira issue transition <key> <status-or-transition>` (alias `move`)  *(write)*
Match by target status name or transition name. `--resolution`, `--comment`, `--markdown`.

### `jira issue comment <key> --body <text>`  *(write)*
`--body`/`-b` (required), `--markdown`.

### `jira issue comments <key>`
List comments. `--limit`/`-n`.

### `jira issue worklog <key> --time <dur>`  *(write)*
`--time` (e.g. `"3h 30m"`, required), `--comment`, `--markdown`, `--started` (ISO 8601),
`--adjust` (`auto|leave|new|manual`), `--new-estimate`.

### `jira issue worklogs <key>`
List worklog entries. `--limit`/`-n`.

### `jira issue attach <key> <file>...`  *(write)*
Upload one or more files.

### `jira issue attachments <key>`
List attachment metadata.

### `jira issue download <attachmentId> [--out <path>]`
Download an attachment (defaults to its filename). Credentials are only sent to the configured
site's exact origin: a redirect elsewhere is followed without them, and on Server/DC the
attachment's content URL must be on that origin (set `--site` to Jira's base URL).

### `jira issue link <fromKey> <toKey> --type <Type>`  *(write)*
Create `<fromKey> <type-outward> <toKey>`. `--comment`, `--markdown`.

### `jira issue link-types`
List available link types (ID, NAME, OUTWARD, INWARD).

### `jira issue watch <key>` / `unwatch <key>` / `watchers <key>`  *(watch/unwatch are writes)*
`watch`/`unwatch` take `--user` (defaults to you).

### `jira issue vote <key>` / `unvote <key>` / `votes <key>`  *(vote/unvote are writes)*

---

## project (alias `projects`)

- `jira project list [--query <q>] [--limit/-n N]` — columns KEY, NAME, TYPE, LEAD.
- `jira project get <idOrKey>`
- `jira project create --key <K> --name <N> [--type software|service_desk|business] [--lead <user>] [--template <key>] [-d <desc>] [--field k=v]`  *(write; needs project-admin / manage:jira-project)*
- `jira project update <idOrKey> [--name] [-d <desc>] [--lead <user>] [--field k=v]`  *(write)*
- `jira project delete <idOrKey> [--enable-undo] [--yes]`  *(write)*

## user (alias `users`)

- `jira user search <query> [--limit/-n N]`: resolve a person to an accountId (username on Server/DC).
- `jira user get <accountId>` (a username on Server/DC)

## field (alias `fields`)

- `jira field list [--custom]` — id + name + JQL clause names.

---

## board (alias `boards`) — Agile

- `jira board list [--project/-p <key>] [--type scrum|kanban|simple] [--limit/-n N]`
- `jira board get <boardId>`
- `jira board issues <boardId> [--limit/-n N]`
- `jira board backlog <boardId> [--limit/-n N]`

## sprint (alias `sprints`) — Agile

- `jira sprint list --board/-b <id> [--state future,active,closed] [--limit/-n N]`
- `jira sprint get <sprintId>`
- `jira sprint create --board/-b <id> --name <name> [--start <iso>] [--end <iso>] [--goal <text>]`  *(write)*
- `jira sprint issues <sprintId> [--limit/-n N]`

## epic (alias `epics`) — Agile

- `jira epic get <epicKey>`
- `jira epic issues <epicKey> [--limit/-n N]`

---

## Exit codes

`0` success; `1` on error. With `-o json`, errors are emitted as `{"error": "...", "status_code": N}`
on stderr; otherwise as `Error: <message>`.
