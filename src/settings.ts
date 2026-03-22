import { App, PluginSettingTab, Setting } from "obsidian";
import MyPlugin from "./main";

export interface MyPluginSettings {
	exampleSetting: string;
}

export const DEFAULT_SETTINGS: MyPluginSettings = {
	exampleSetting: "default value",
};

export class SampleSettingTab extends PluginSettingTab {
	plugin: MyPlugin;
	private debounceTimers: Map<string, number> = new Map();

	constructor(app: App, plugin: MyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();
		containerEl.createEl("h2", { text: "My Plugin Settings" });

		new Setting(containerEl)
			.setName("Example Setting")
			.setDesc("An example setting")
			.addText((text) =>
				text
					.setValue(this.plugin.settings.exampleSetting)
					.onChange((value) => {
						this.debounceSave("exampleSetting", value, 300);
					})
			);
	}

	private debounceSave(key: keyof MyPluginSettings, value: string, delay: number): void {
		const existing = this.debounceTimers.get(key);
		if (existing) {
			window.clearTimeout(existing);
		}
		const timer = window.setTimeout(async () => {
			this.plugin.settings[key] = value;
			await this.plugin.saveSettings();
			this.debounceTimers.delete(key);
		}, delay);
		this.debounceTimers.set(key, timer);
	}
}
