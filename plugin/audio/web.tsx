import { defineFacet } from "@earendil-works/pi-roam/v1";
import { useComponent } from "@earendil-works/pi-roam/v1/web";
import { useSessionSide } from "@earendil-works/pi-roam/v1/web/transcript";
import { element, type ElementProps } from "../core/contract.web.ts";
import { Resource, type PlayerProps } from "../embed/contract.web.ts";
import { spec, fromBlock } from "./spec.ts";
import { Player } from "./player.tsx";
function Sound(props: PlayerProps) {
	const side = useSessionSide();
	return <Player {...props} open={side ? props.open : undefined} />;
}
function Clip({ attributes: { path, mode, label }, scope }: ElementProps) {
	const View = useComponent(Resource);
	if (!View || !scope?.session || scope.conversation === undefined) return <span>{label}</span>;
	return <View {...scope} path={path} mode={mode} label={label} viewer="pi.files.sound" Player={Sound} />;
}
export default defineFacet((_, self) => element(self, { ...spec, fromBlock, component: Clip }));
