import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "Thing",
			doc: "edic.thing",
			usage:
				'Roam Things: use a standalone paragraph [Title](thing://ID) to open, ![Title](thing://ID) to embed the live view, or <Thing id="ID" height="480" /> (height and view optional). Replace ID with the actual Thing ID. Choose by context; not a snapshot.',
		},
	]),
);
