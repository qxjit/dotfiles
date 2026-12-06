# Workspaces in story directories

These add to komux's `komux-workspaces` rule for the flipstone story directories.

- **A part's worktree** goes inside the story directory, named `<repo>-<part>` on a branch `<story>/<slug>-<part>`, so `mom story cleanup` finds it by the story's prefix:

  ```sh
  git -C <story dir>/<repo> worktree add ../<repo>-<part> -b <story>/<slug>-<part>
  ```

  Its `scripts/bootstrap` gives it its own ports.
- **Reviews at a story's end** go through `/finish` step 4, which writes the review page and starts the review's Claude.
