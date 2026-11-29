# Contributing

Bug reports, documentation fixes, and focused improvements are welcome. For a larger change, open an issue first and describe the problem, expected behavior, and affected command or component.

Before submitting a pull request, run the relevant checks:

~~~sh
npm ci && npm test && npm run build
~~~

Keep telemetry parsing local and read-only; use synthetic SQLite fixtures for tests. In the pull request, summarize the behavior change and include test output or manual reproduction steps. Do not commit credentials, private user data, or machine-specific output.
