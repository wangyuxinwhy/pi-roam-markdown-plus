import { plugin } from "@earendil-works/pi-roam/v1/web";
import type { ComponentType } from "react";
import type { Scope } from "../core/contract.web.ts";
export type PlayerProps = {
	caption?: string | undefined;
	/** One read, authorized when requested. Do not request large files on scroll. */
	preview: (limit: number) => Promise<{ url: string } | { large: true } | undefined>;
	label: string;
	path: string;
	pending: boolean;
	open: () => void;
	download: () => void;
	url: () => Promise<string | undefined>;
};
export type ResourceProps = Scope & {
	caption?: string | undefined;
	path: string;
	label: string;
	mode: string;
	viewer: string;
	Player: ComponentType<PlayerProps>;
};
export const Resource = plugin("edic.embed").component<ResourceProps>("resource");
