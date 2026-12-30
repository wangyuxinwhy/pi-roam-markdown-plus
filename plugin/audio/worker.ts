import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "SoundClip",
			doc: "edic.audio",
			usage:
				"For local audio in the current working folder, use a standalone paragraph: ![Listen](outputs/file.wav) to play here, [Open](outputs/file.wav) to open. Optional label: Title · Subtitle. Live file, not a snapshot.",
		},
	]),
);
