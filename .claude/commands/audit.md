Run a full security audit and fix cycle, then verify the test suite still passes.

Steps:
1. Run `npm audit` to surface known vulnerabilities
2. Run `npm audit fix` to automatically apply safe fixes
3. Run `npm test` to confirm no tests were broken by the fixes

If `npm audit fix` reports vulnerabilities that require `--force` (breaking changes), stop and report them to the user rather than applying them automatically.
