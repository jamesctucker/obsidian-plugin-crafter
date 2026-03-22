# AGENTS.md

Instructions for OpenCode agents building Obsidian plugins.

## Project Overview

This is an Obsidian plugin template with pre-configured OpenCode agent support. It uses TypeScript, esbuild, and follows Obsidian's plugin architecture.

## Obsidian Plugin Architecture

### Core Concepts

- **Entry Point**: `src/main.ts` exports a default class extending `Plugin`
- **Lifecycle**: `onload()` (setup) → `onunload()` (cleanup)
- **Settings**: Persisted via `loadData()` / `saveData()` using JSON
- **Commands**: Registered via `addCommand()` for the command palette
- **Views**: Custom views (MarkdownView, etc.) via `registerView()`
- **Events**: Register via `registerEvent()` for app events

### Key Imports

```typescript
import { App, Editor, MarkdownView, Notice, Plugin, Modal, Setting } from "obsidian";
```

### Plugin Components

| Component | Description |
|-----------|-------------|
| `addCommand()` | Command palette entries |
| `addSettingTab()` | Settings tab in plugin settings |
| `addRibbonIcon()` | Icon in left sidebar |
| `addStatusBarItem()` | Status bar element |
| `registerDomEvent()` | DOM event listeners |
| `registerInterval()` | Timed callbacks |

## Build System

### Commands

```bash
npm run dev    # Watch mode with hot reload
npm run build  # Production build
npm run lint   # Run ESLint
```

### Output

- `main.js` - Bundled plugin entry point
- `main.js.map` - Source map (dev mode)

## Adding Svelte UI

When the plugin needs a custom UI:

1. Install Svelte dependencies:
   ```bash
   npm install --save svelte svelte-preprocess
   npm install --save-dev @sveltejs/vite-plugin-svelte
   ```

2. Create `src/MyComponent.svelte`

3. Use `mount()` from `svelte` to render:
   ```typescript
   import { mount } from "svelte";
   import MyComponent from "./MyComponent.svelte";
   
   const instance = mount(MyComponent, { target: containerEl, props: {} });
   ```

4. Unmount in `onunload()`:
   ```typescript
   instance.unmount();
   ```

## Obsidian API Reference

### App

```typescript
app.workspace.getActiveViewOfType(MarkdownView)
app.workspace.getActiveFile()
app.metadataCache.getFileCache(file)
app.vault.read(file)
app.vault.modify(file, content)
```

### Editor

```typescript
editor.getSelection()
editor.replaceSelection(text)
editor.getLine(n)
editor.getValue()
```

### File

```typescript
file.basename
file.extension
file.path
await app.vault.create(path, content)
await app.vault.delete(file)
await app.vault.rename(file, newPath)
```

## CSS Variables

Obsidian provides CSS variables for consistent styling:

```css
--background-primary
--text-normal
--text-muted
--accent-color
--interactive-normal
--interactive-hover
--font-family
--font-size
```

See full reference: https://docs.obsidian.md/Reference/CSS+variables/Components/Button

## Common Patterns

### Settings Tab

```typescript
export class MySettingTab {
    display(): void {
        const { containerEl } = this;
        containerEl.empty();
        containerEl.createEl("h2", { text: "Title" });

        new Setting(containerEl)
            .setName("Name")
            .setDesc("Description")
            .addText(text => text.onChange(async (value) => {
                this.plugin.settings.key = value;
                await this.plugin.saveSettings();
            }));
    }
}
```

### Modal

```typescript
class MyModal extends Modal {
    constructor(app: App) {
        super(app);
    }

    onOpen() {
        const { contentEl } = this;
        contentEl.setText("Hello!");
    }

    onClose() {
        contentEl.empty();
    }
}
```

## Debugging

### In Development

1. Run `npm run dev` to watch for changes
2. Install the **Hot Reload** community plugin in Obsidian for live updates
3. Check console output in Obsidian's developer console (View → Toggle Developer Tools)

### Common Issues

- **Plugin not loading**: Check manifest.json `id` matches folder name
- **Type errors**: Ensure `tsconfig.json` is correct and `npm run build` succeeds
- **Settings not saving**: Verify `loadSettings()` and `saveSettings()` are called properly

## Publishing Checklist

1. Update `manifest.json` with correct id, name, version, description
2. Update `package.json` version
3. Update `README.md` with installation instructions
4. Create versions.json for release compatibility
5. Zip the plugin folder (excluding node_modules, .git, etc.)
6. Submit to Obsidian community plugin list or distribute manually

## Available Skills

The following skills are available after running `npm run bootstrap-skills`:

| Skill | Purpose |
|-------|---------|
| `superpowers/brainstorming` | Feature planning and requirements exploration |
| `superpowers/systematic-debugging` | Bug investigation and root cause analysis |
| `superpowers/test-driven-development` | TDD workflow for reliable code |
| `superpowers/writing-plans` | Creating implementation plans |
| `superpowers/verification-before-completion` | Pre-commit verification checks |
| `superpowers/requesting-code-review` | Code review workflow |
| `superpowers/receiving-code-review` | Handling code review feedback |
| `skills-template/code-review` | General code quality review |
| `skills-template/security-best-practices` | Security guidance |
| `agents/typescript-advanced-types` | Advanced TypeScript patterns |
| `anthropics/frontend-design` | UI design guidance |
| `impeccable/polish` | UI polish and refinement |

## Useful Resources

- [Obsidian Developer Docs](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)
- [Sample Plugin](https://github.com/obsidianmd/obsidian-sample-plugin)
- [Svelte in Obsidian](https://docs.obsidian.md/Plugins/Getting+started/Use+Svelte+in+your+plugin)
- [CSS Variables Reference](https://docs.obsidian.md/Reference/CSS+variables/Components/Button)
