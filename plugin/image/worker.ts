import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "WorkspacePicture",
			doc: "edic.image",
			usage:
				'For workspace images use a standalone paragraph: ![Title](outputs/image.png "Optional caption") to show, or [Open](outputs/image.png) to open. Relative paths only. No SVG or external URLs.',
		},
	]),
);
