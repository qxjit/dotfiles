# Reading GitHub

Use the GitHub MCP tools for pull requests, reviews and CI, not `gh` in Bash:

- A pull request, its review threads, reviews, comments, files or check runs: `pull_request_read`.
- Finding pull requests: `list_pull_requests` or `search_pull_requests`.
- CI runs and their logs: `actions_list`, `actions_get`, and `get_job_logs` with `failed_only` or `tail_lines` to keep logs short.
- A pull request's diff: `remax hunks --pr N`, not the GitHub tools.

These reads need no approval. Replying on a thread, editing a pull request, reviewing and triggering workflows ask the user first. Creating and merging pull requests are refused: leave those to the user.

Use `gh` only for what the tools can't do, and expect it to ask the user. Never run `gh auth token` or the GitHub headers script.
