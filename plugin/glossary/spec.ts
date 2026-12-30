import type { ElementSpec } from "../core/contract.ts";
export const termSpec: ElementSpec = {
	name: "Term",
	kind: "inline",
	schema: { ref: { max: 64 } },
	guide: {
		when: "Glossary terms and aliases are linked automatically. Write naturally, no tags.",
		example: "automatic",
	},
};
