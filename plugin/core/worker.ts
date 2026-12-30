import { collectedByKey, contribute, defineFacet } from "@earendil-works/pi-roam/v1";
import { CODEMODE_TOOL_NAME, defineExtension, section } from "@earendil-works/pi-roam/v1/worker";
import { HarnessPlugins } from "@earendil-works/pi-roam/v1/worker/harness";
import { Hints, type Hint } from "./contract.worker.ts";
import { markdownPlugin } from "./plugin.ts";
const brief =
	"Pi Roam chat: use ordinary Markdown. Keep key facts in prose. Only use tags listed below. No JS or expressions. Omit MD+ in plain text, code, structured output and agent reports.";
const docsRead = "pi__docs__tools__read";

export default defineFacet((host) => {
	host.serve(Hints, {
		compose: (table, { report }) => collectedByKey<Hint>(table, (x) => x.name.toLowerCase(), report),
	});
	contribute(host, markdownPlugin.id("guide"), (part) => {
		const hints = part.registry(Hints);
		part.contribute(HarnessPlugins, [
			defineExtension({
				name: markdownPlugin.id("format"),
				sections: [
					section("markdown_plus", ({ agent }) => {
						const active = hints.value;
						if (!active?.size) return undefined;
						// Stable registry order and whole lines only. Only the local plugins' static
						// contributions are considered, never the history, workspace or DOM.
						const canRead =
							agent.tools.some((t) => t.name === CODEMODE_TOOL_NAME) &&
							agent.callable.some((t) => t.name === docsRead);
						const docs = new Set<string>();
						let text = brief;
						for (const {
							value: { usage, doc },
						} of active.values()) {
							if (text.length + 1 + usage.length > 1400) continue;
							text += "\n" + usage;
							if (canRead && docs.size < 4 && /^[a-z][a-z0-9.:-]{1,63}$/.test(doc)) docs.add(doc);
						}
						if (docs.size) text += "\nDetails if needed via " + docsRead + ": " + [...docs].join(", ");
						return text === brief ? undefined : text;
					}),
				],
			}),
		]);
	});
});
