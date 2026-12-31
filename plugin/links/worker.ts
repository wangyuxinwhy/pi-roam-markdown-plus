import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "LinkCard",
			doc: "edic.links",
			usage:
				'Use ordinary Markdown for links. For an explicit standalone resource card: <LinkCard url="https://..." /> (optional label). Unsupported sites fall back to a link.',
		},
	]),
);
