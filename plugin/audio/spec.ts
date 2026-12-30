import type { ElementSpec } from "../core/contract.ts";
import { relative, resource } from "../embed/path.ts";
export const spec: ElementSpec = {
	name: "SoundClip",
	kind: "block",
	schema: { path: { max: 512 }, label: { max: 160 }, mode: { values: ["embed", "link"] } },
	validate: ({ path }) => relative(path) && /\.(?:wav|mp3|m4a|ogg|oga|opus|flac|aac)$/i.test(path),
};
export function fromBlock(source: string) {
	return resource(source);
}
