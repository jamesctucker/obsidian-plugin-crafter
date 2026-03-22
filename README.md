# Obsidian OpenCode Template

A template for quickly building Obsidian plugins with OpenCode agent support.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Bootstrap skills** (optional, enables agent assistance)
   ```bash
   npm run bootstrap-skills
   ```
   Then restart OpenCode. Available skills include:
   - `superpowers/brainstorming` — Feature planning
   - `superpowers/systematic-debugging` — Bug investigation
   - `superpowers/test-driven-development` — TDD workflow
   - `superpowers/writing-plans` — Implementation plans
   - `superpowers/verification-before-completion` — Pre-commit checks
   - `superpowers/requesting-code-review` — Code review workflow
   - `superpowers/receiving-code-review` — Handling review feedback
   - `skills-template/code-review` — General code quality
   - `skills-template/security-best-practices` — Security guidance
   - `agents/typescript-advanced-types` — Advanced TypeScript
   - `anthropics/frontend-design` — UI design
   - `impeccable/polish` — UI polish

3. **Start development**
   ```bash
   npm run dev
   ```

4. **Enable hot reload** in Obsidian: Install the "Hot Reload" community plugin from Obsidian's community plugins.

5. **Load the plugin** in Obsidian:
   - Copy `manifest.json` and `main.js` to your vault's `.obsidian/plugins/your-plugin-id/` folder
   - Or symlink the repo folder for development

## Project Structure

```
.
├── src/
│   ├── main.ts      # Plugin entry point
│   └── settings.ts  # Settings tab
├── .opencode/
│   ├── opencode.json   # OpenCode config
│   └── skills/         # Agent skills (after bootstrap)
├── scripts/
│   └── bootstrap-skills.sh  # Install recommended skills
├── package.json
├── tsconfig.json
├── esbuild.config.mjs
├── manifest.json
└── AGENTS.md        # Agent instructions
```

## Adding Svelte UI

When your plugin needs a custom UI:

```bash
npm install --save svelte svelte-preprocess
npm install --save-dev @sveltejs/vite-plugin-svelte
```

See [AGENTS.md](AGENTS.md) for full Svelte integration instructions.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Watch mode with hot reload |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run bootstrap-skills` | Install recommended agent skills |

## Resources

- [Obsidian Developer Docs](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)
- [Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin)
- [Svelte in Obsidian](https://docs.obsidian.md/Plugins/Getting+started/Use+Svelte+in+your+plugin)
