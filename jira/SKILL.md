---
name: jira
description: "Guide for driving Jira (Cloud and Server/Data Center) from the terminal with the `jira` CLI. Use whenever the user mentions Jira issues or tickets (keys like ABC-123), JQL, sprints, boards, epics, the backlog, transitions or moving a ticket to a status, assigning, creating, editing or closing tickets, comments, worklogs or logging time, attachments, issue links, watchers, Jira projects, components, releases/fix versions, filters, users or custom fields, or wants to automate Jira from a script or agent."
---

# Jira CLI: agent guide

The `jira` binary talks to the Jira REST API (v3 on Cloud, v2 on Server/Data Center) and the Agile
API for boards and sprints. Always pass `-o json` when you need to read the result; informational
messages go to stderr, data to stdout.

## Setup check

```bash
jira status -o json          # site, deployment, authenticated true/false; exits nonzero if not
jira whoami -o json          # the current user (accountId on Cloud, username on Server/DC)
```

Not logged in? Ask the user to run `jira auth login` (browser OAuth with their own app) or
`jira auth login --type api_token`. In CI, set `JIRA_SITE`, `JIRA_EMAIL` and `JIRA_TOKEN` (Cloud API
token) or `JIRA_SITE` + `JIRA_TOKEN` + `JIRA_AUTH_TYPE=pat` (Server/DC); no login needed. Never print
or echo credentials, and never pass a token on the command line when an env var works.

Several sites: each login is a profile (`jira auth list -o json`). Pass `--profile <name>` to target
one without changing the user's current profile; don't run `jira auth use` unless asked.

## Safety

- Prefer `--read-only` when only reading; it blocks every write before any request.
- Use `--no-input` in scripts. Destructive commands (`issue delete`, `project delete`, `sprint delete`,
  `filter delete` ...) then need `--yes`. Ask the user before deleting anything; `project delete`
  without `--enable-undo` is permanent.
- `issue create` is duplicate-safe: an exact type/summary/parent match you created in the same project
  in the last 10 minutes is returned instead of a new issue, so retrying is safe.
- Unsure if a command writes? `jira commands resolve -- <args>` reports `effect` without running it.
- `-t` is the global `--token` flag and `-s` is `--site`; don't use them as shorthands for anything else.

## How to refer to things

- Issues by key (`ABC-123`); projects by key (`ABC`); boards and sprints by numeric id (find them with
  `jira board list` and `jira sprint list --board <id>`).
- Users: email, display name, `@me`, or `id:<accountId>` (`id:<username>` on Server/DC). An ambiguous
  name fails and lists the matches; look people up with `jira user search "<name>" -o json`.
- Statuses: `issue transition` matches the target status or the transition name, case-insensitively.
- Rich text (`-d`, `--body`, `--comment`) is sent as ADF on Cloud; add `--markdown` for headings,
  lists, bold and links. On Server/DC write Jira wiki markup (`--markdown` is rejected there).

## Core workflows

```bash
# find
jira issue list --mine -o json                                  # my open issues
jira issue list -p ABC --status "In Progress" --type Bug -o json
jira issue search "project = ABC AND statusCategory != Done ORDER BY updated DESC" -o json
jira issue search "assignee = currentUser() AND resolution IS EMPTY" --all -o json
jira issue search "project = ABC AND issuetype = Bug" --count -o json
jira jql parse "project = ABC AND statusCategory != Done" -o json   # validate JQL (Cloud)

# read one
jira issue get ABC-123 -o json
jira issue get ABC-123 --fields summary,status,assignee --expand changelog -o json
jira issue comments ABC-123 -o json

# create
jira issue create -p ABC --type Task --summary "Set up CI" -d "Details" -a @me -l ci -o json
jira issue create -p ABC --type Sub-task --summary "Write tests" --parent ABC-120 -o json
jira issue create -p ABC --type Bug --summary "X" --field customfield_10010=5 -o json
jira issue createmeta ABC --type Bug -o json                    # required fields for that type

# change
jira issue edit ABC-123 --summary "New title" --add-label triaged --remove-label blocker
jira issue assign ABC-123 --to jane@acme.com                    # or @me, id:<accountId>, default, none
jira issue transitions ABC-123 -o json                          # what moves are allowed
jira issue transition ABC-123 "In Progress"
jira issue transition ABC-123 Done --resolution Fixed --comment "Shipped"

# talk, log, link
jira issue comment ABC-123 --body "**Fixed** in #42" --markdown
jira issue worklog ABC-123 --time "1h 30m" --comment "code review"
jira issue attach ABC-123 ./error.log
jira issue link ABC-1 ABC-2 --type Blocks                       # "ABC-1 blocks ABC-2"
jira issue watch ABC-123
```

## Agile, projects, fields

```bash
jira board list -p ABC -o json
jira sprint list --board 42 --state active -o json
jira sprint issues 100 -o json
jira sprint add-issues 100 ABC-1 ABC-2
jira backlog move ABC-3
jira epic issues ABC-10 -o json
jira project list -o json ; jira project get ABC -o json
jira release list ABC -o json                                   # fix versions
jira user assignable --project ABC "jane" -o json
jira field list --custom -o json                                # custom field ids and JQL names
jira filter run 10042 -o json                                   # run a saved filter
```

There is no raw-API command. For fields the CLI doesn't model, use `--fields`/`--expand` on
`issue get`, `--field name=value` on `issue create`, and `jira issue editmeta ABC-123 -o json` to see
what can be edited.

## Server/Data Center

Users are usernames, rich text is wiki markup, and a few commands are Cloud only (they fail before
sending a request): `filter list|search`, `label list`, `jql parse`, `webhook`, `user bulk`,
`permission permitted-projects`, `group members --group-id`, `project delete --enable-undo`.

## When the CLI itself breaks

If a `jira` command crashes, returns wrong or missing data, gives an error that doesn't say what to
do, or a feature you need is missing, report it right away (no need to ask):

```bash
jira report-bug --title "<one line: what broke>" -d "<what you ran, expected, and got>"
```

Use `--title` (not `-t`, which is `--token`). The last failed command and its error are attached and
scrubbed automatically (values you typed, ids, names, numbers, emails, hosts, tokens removed); it
prints the issue URL. Reports are **public**: describe the behavior, never the data. No site, project,
board, issue or people names, and no issue keys or ids in the title or description. Don't report login
or permission problems (401/403), your own invalid input or JQL, or Jira outages (HTTP 5xx). If it
says bug reports are turned off (`NO_BUG_REPORTS` or `JIRA_NO_BUG_REPORTS`), don't report and don't
work around it.

## Errors

Exit code 1. With `-o json`, stderr is `{"error": "...", "status_code": N}`.

- "no Jira site configured": not logged in; see Setup check.
- 401: bad or expired token, or `JIRA_EMAIL` isn't the token's owner. 403: no permission, or the
  OAuth scope wasn't granted (Agile commands over OAuth need `jira-software` scopes).
- 400 on search: JQL must be bounded (a real restriction, not only `ORDER BY`).
- "no transition matching": run `jira issue transitions <key>` and use one of those names.
- 429 is retried automatically with backoff.

Full reference: `references/commands.md` (plus `references/issues-api.md`,
`references/search-jql-projects-users.md`, `references/agile-adf-conventions.md`), or
`jira <command> --help`. Auth details: `../docs/CREDENTIALS.md`.
