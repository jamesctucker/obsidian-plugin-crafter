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
					.onChange(async (value) => {
						this.plugin.settings.exampleSetting = value;
						await this.plugin.saveSettings();
					})
			);
	}
}
