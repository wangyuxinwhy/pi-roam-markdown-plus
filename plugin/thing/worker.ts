import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "Thing",
			doc: "edic.thing",
			usage:
				'Roam Things, standalone: [Title](thing://ID) opens the original. <Thing id="ID" /> embeds the live view (optional label, view and height="480"). Use the actual Thing ID. Not a snapshot.',
		},
	]),
);
