import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "AudioPlayer",
			doc: "edic.audio",
			usage:
				'Workspace audio, standalone: <AudioPlayer path="outputs/file.wav" /> for playback (optional label="Title · Subtitle"), [Open](outputs/file.wav) to open. Relative paths only.',
		},
	]),
);
