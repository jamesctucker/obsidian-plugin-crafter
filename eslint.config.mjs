import eslintPluginObsidian from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

export default [
	...tseslint.configs.recommended,
	{
		files: ["src/**/*.ts"],
		plugins: {
			"obsidianmd": eslintPluginObsidian,
		},
		rules: {},
	},
	{
		ignores: ["main.js", "main.js.map"],
	},
];
