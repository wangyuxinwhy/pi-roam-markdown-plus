import { collect, defineFacet } from "@earendil-works/pi-roam/v1";
import { Hints } from "../core/contract.worker.ts";
export default defineFacet((_, self) =>
	collect(self, Hints, [
		{
			name: "File",
			doc: "edic.embed",
			usage:
				'Workspace, standalone: <File path="src/app.ts" lines="1-20" /> (lines optional, view="source" for raw text), <File path="outputs/file.wav" /> for audio, <Directory path="src" /> for a browsable folder. Relative paths, optional label and height. Current files, not snapshots.',
		},
	]),
);
