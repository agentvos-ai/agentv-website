## Contributing & Branch Protection

All changes to `main` must be submitted through a pull request with linear commit history. Direct pushes, force pushes, and branch deletions are disabled. Pull request approvals are scaled to the number of active maintainers with write access.

## Pre-commit security checks

Run `npm ci` and install Gitleaks 8.19 or newer and the CodeQL CLI bundle. Put both commands on your `PATH` or put the Gitleaks binary in `.security-tools/` and extract the CodeQL bundle into that same directory so its executable is inside `.security-tools/codeql/`. Then run `npm run hooks:install` once per clone. [Gitleaks releases](https://github.com/gitleaks/gitleaks/releases) · [CodeQL CLI setup](https://docs.github.com/en/code-security/how-tos/find-and-fix-code-vulnerabilities/scan-from-the-command-line/set-up-codeql-cli)

The hook blocks staged `.env` files, scans staged changes with Gitleaks, and runs the repository security tests on a temporary snapshot of the Git index. A staged change to JavaScript, TypeScript, HTML, or a GitHub Actions workflow also runs CodeQL on that snapshot. Missing tools for the checks that run, failed tests, and CodeQL findings block the commit. Run `git hook run pre-commit` to check staged changes manually.
