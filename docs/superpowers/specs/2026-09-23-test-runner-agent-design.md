# Test Runner Agent Design

## Purpose

Add a project-scoped Codex custom agent that runs this repository's unit and
browser test suites and reports their actual results. The agent is for
verification and reporting only; it must not edit or repair application or test
code.

## Agreed requirements

- Run both the unit and browser test suites.
- Continue to the second suite even if the first suite fails.
- Report the exact commands and each suite's result.
- For failures, report failing test names and file locations when available,
  plus a concise error summary. Distinguish test failures from command/setup
  failures.
- Do not modify or repair code.
- Do not claim tests passed when no tests were discovered or when execution did
  not complete.

## Proposed design

Add `.codex/agents/test-runner.toml`, a standalone project-level custom-agent
definition. Its required fields are `name`, `description`, and
`developer_instructions`; use `test_runner` as the agent name. Codex's official
subagent documentation describes project-scoped custom agents in this folder
and these required fields.

The agent runs these commands from the repository root, sequentially:

1. `pnpm test --run` for unit tests.
2. `pnpm test:browser --run` for browser tests.

It records each command's exit status and relevant output. A failure in one
suite does not prevent the other suite from running. It finishes with a compact
summary covering both suites, including failure details or execution blockers.

The agent inherits the calling session's execution permissions so it can run
the test tooling. Its instructions prohibit editing, formatting, or otherwise
changing source and test files. The agent reports results to the parent agent;
it does not make code changes in response to failures.

## Alternatives considered

- **Add test instructions to `AGENTS.md`:** this would affect all agents and
  would not provide a distinct specialist that can be explicitly delegated to.
- **Add a test script:** this would standardize commands but would not create a
  reporting agent or enforce the reporting-only role.

The custom agent is the smallest option that provides an explicitly callable
specialist while leaving existing shared instructions alone.

## Scope

The change adds only the custom-agent definition. It does not change package
scripts, dependencies, application code, test code, or global Codex settings.
