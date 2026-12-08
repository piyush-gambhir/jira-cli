# Security policy

Report vulnerabilities privately through GitHub's "Report a vulnerability"
([Security tab](https://github.com/piyush-gambhir/jira-cli/security/advisories/new)) rather than a
public issue. You'll get a reply within a week.

## How the CLI handles credentials

- Credentials (API tokens, PATs, passwords, OAuth client secrets, access and refresh tokens) live in
  `~/.config/jira-cli/config.yaml` (or `$XDG_CONFIG_HOME/jira-cli/config.yaml`), mode `0600` in a
  `0700` directory, written atomically under a file lock.
- Only `jira auth login` and OAuth token refresh write credentials. Values passed with flags or
  environment variables (`JIRA_TOKEN`, `JIRA_PASSWORD`, ...) are otherwise used for that run only.
- OAuth 2.0 (3LO) uses your own Atlassian app. Release binaries embed no client id or secret. The
  callback listens only on `127.0.0.1`, and the `state` parameter is checked. Rotated refresh tokens
  are written back under the file lock.
- `jira auth logout` removes the profile and its stored credentials from the config file. It does not
  revoke tokens at Atlassian: revoke API tokens at id.atlassian.com, or the app's access in your
  Atlassian account settings.
- Credentials are never logged: `--verbose` prints only the method, URL and status of each request.
  The `Authorization` header and cookies are dropped if Jira redirects to another origin.
- `jira update` verifies the SHA-256 checksum of the downloaded release.
- `jira report-bug` files public GitHub issues. It scrubs tokens, emails, URLs, hosts, IPs, ids, issue
  keys, long numbers, names and quoted text (and the values you typed, if Jira echoes them back), keeps
  only command words and flag names, and never includes your site, account or credentials. Turn it off
  with `NO_BUG_REPORTS=1` or `JIRA_NO_BUG_REPORTS=1`.
