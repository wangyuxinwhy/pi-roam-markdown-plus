import { collect, type FacetSelf, type TableItem } from "@earendil-works/pi-roam/v1";
import type { ComponentType, ReactNode } from "react";
import { markdownPlugin } from "./plugin.ts";
import type { Attributes, ElementSpec } from "./contract.ts";
import type { AnswerBodyProps } from "@earendil-works/pi-roam/v1/web/transcript";
export type Scope = Pick<AnswerBodyProps, "session" | "conversation">;
export type ElementProps = { scope?: Scope; attributes: Attributes; children?: ReactNode };
export type LiveProps = { children: (match: NonNullable<ElementSpec["match"]>) => ReactNode };
export type Definition = ElementSpec & {
	component: ComponentType<ElementProps>;
	live?: ComponentType<LiveProps>;
	/** A Markdown recognizer is exclusive unless it also opts in to its own explicit tag. */
	allowTag?: boolean;
	fromBlock?: (source: string) => Attributes | undefined;
};
export const Elements = markdownPlugin.registry<readonly Definition[], ReadonlyMap<string, TableItem<Definition>>>(
	"answer-elements",
	{ version: 1 },
);
export function element(self: FacetSelf, definition: Definition) {
	collect(self, Elements, [definition]);
}
