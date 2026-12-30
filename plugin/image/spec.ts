import type { ElementSpec } from "../core/contract.ts";
import { relative, resource } from "../embed/path.ts";
export const spec: ElementSpec = {
	name: "WorkspacePicture",
	kind: "block",
	schema: {
		path: { max: 512 },
		label: { max: 160 },
		caption: { optional: true, max: 240 },
		mode: { values: ["link", "embed"] },
	},
	validate: ({ path }) => relative(path) && /\.(?:png|jpg|jpeg|gif|webp|avif|bmp|ico)$/i.test(path),
};
export function fromBlock(source: string) {
	return resource(source, true);
}
