import { checkValue, ViewId } from "@earendil-works/pi-roam/v1";
import type { ElementSpec } from "../core/contract.ts";

// An opaque Roam id, not a URL to fetch. Never pass thing:// to the browser.
export const spec: ElementSpec = {
	name: "Thing",
	kind: "block",
	schema: {
		id: { max: 128 },
		label: { optional: true, max: 160 },
		mode: { optional: true, values: ["link", "embed"] },
		view: { optional: true, max: 256 },
		height: { optional: true, max: 4 },
	},
	validate: ({ id, view, height }) =>
		/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(id) &&
		(view === undefined || checkValue(ViewId, view) === undefined) &&
		(height === undefined || (/^[1-9]\d{0,3}$/.test(height) && Number(height) <= 4096)),
};

export function fromBlock(source: string) {
	const match = /^(!?)\[([^\[\]\\<>\r\n]*)\]\(thing:\/\/([^()\s]+)\)$/.exec(source);
	if (!match) return;
	const [, bang, text, id] = match;
	const label = text.trim();
	return { id, ...(label ? { label } : {}), mode: bang ? "embed" : "link" };
}
