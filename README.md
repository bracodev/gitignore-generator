## 💻 CLI Usage

The compiled CLI (`dist/cli.js`) is exposed as `gitignore-gen`. It resolves bare technology names directly (no category prefixes like `frameworks.` or `editor.` required) and outputs rules grouped into commented blocks per stack, tool, or framework.

### Running the CLI

```bash
# After installing globally or linking locally
gitignore-gen <command> [technologies...] [flags]

# Or without installing globally
npx @bdev-os/gitignore-generator <command> [technologies...] [flags]
```

### Commands

| Command    | Description                                                                                                           |
| :--------- | :-------------------------------------------------------------------------------------------------------------------- |
| `generate` | Compiles `.gitignore` rules for the requested technologies and prints a human-readable summary or raw output.         |
| `write`    | Writes the compiled rules directly to `.gitignore` in the current directory with progress feedback and summary stats. |

### Flags

| Flag       | Applies to | Description                                                                                         |
| :--------- | :--------- | :-------------------------------------------------------------------------------------------------- |
| `--stdout` | `generate` | Prints the raw `.gitignore` content directly to stdout (ideal for piping or redirecting to a file). |
| `--stats`  | `generate` | Includes a summary with included technologies, per-technology rule counts, and shared rules.        |

### Examples

```bash
# Generate with a human-readable summary
gitignore-gen generate node laravel vscode

# Print raw .gitignore content with stats
gitignore-gen generate node typescript --stdout --stats

# Pipe raw output to a custom file
gitignore-gen generate macos windows node --stdout > .gitignore

# Write directly to .gitignore in the current directory
gitignore-gen write node laravel vscode
```

### Example Output Structure

Generated `.gitignore` files are grouped cleanly by technology:

```gitignore
# === Node ===
node_modules/
npm-debug.log*
.env

# === VSCode ===
.vscode/*
!.vscode/extensions.json
```

When using `--stats` or `write`, the CLI reports:

* **Included technologies** — Total number of resolved stacks, tools, or frameworks.
* **Rules per technology** — Breakdown of rule counts contributed by each selection.
* **Shared rules** — Deduplicated patterns overlapping across multiple technologies.