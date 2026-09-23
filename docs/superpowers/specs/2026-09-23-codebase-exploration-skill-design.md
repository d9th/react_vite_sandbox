# Codebase Exploration Skill Design

## Goal

Create a reusable personal Codex skill that helps an agent understand an unfamiliar codebase and inspect existing implementations relevant to a user's question. The skill should return a concise, evidence-based summary so the user can make decisions or continue into implementation with less repeated discovery.

## Agreed intent

- Both repository structure and existing implementation details are important.
- The investigation should use parallel subagents where useful; this is the approach the user is most interested in.
- The final result should be a short summary with the files inspected and any unresolved questions.
- Documentation should be compared with the actual repository contents when those claims matter.

## Proposed workflow

1. Read applicable repository instructions and identify the user's investigation question. Ask one focused question only when the target or desired outcome is unclear.
2. Split independent read-only investigations and delegate them concurrently when subagents are available:
   - **Structure track:** map the relevant directories, entry points, configuration, and local conventions.
   - **Implementation track:** trace the feature or behavior named by the user through relevant source, callers, tests, and configuration.
3. Give each investigator a bounded question and require concrete file paths, evidence, findings, and uncertainties. Avoid asking multiple investigators to produce broad, overlapping repository summaries.
4. The coordinating agent combines the findings, checks for overlap or disagreement, and verifies important claims against source files. It reports stale or conflicting documentation when found.
5. If delegation is unavailable or disproportionate to the task, perform the same investigations directly, keeping the two questions distinct.
6. Return a concise summary that explains the repository area and relevant implementation flow, links the important files, and calls out unknowns or evidence gaps.

## Boundaries

- Exploration is read-only. Do not edit files, install dependencies, run tests, or begin implementation unless the user separately asks.
- Use the repository's instructions as context, while treating source and configuration as the evidence for claims about current behavior.
- Keep delegated work read-only and scoped to the user's question.
- Use subagents for independent work, not merely to create parallel activity. Limit the number of agents to the tracks that can produce distinct evidence.

## Success criteria

- The result covers both the codebase map and the relevant existing implementation.
- Key statements are supported by paths and inspected evidence.
- Findings from parallel work are reconciled before they reach the user.
- The summary is concise and identifies uncertainty instead of guessing.
- The investigation does not change the repository.

## Implementation target

Name the skill `codebase-exploration` and install it as a personal skill under `$CODEX_HOME/skills/codebase-exploration`, following the existing Codex skill conventions and the skill-creator workflow.
