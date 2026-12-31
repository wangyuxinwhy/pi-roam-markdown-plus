import { defineFacet } from "@earendil-works/pi-roam/v1";
import { linkProvider, type ProviderProps } from "../links/contract.web.ts";
import { Preview } from "../links/preview.tsx";
import { Titles } from "./titles.ts";
import { feishu, resource } from "./resource.ts";
const icon = (
	<svg viewBox="0 0 24 24" fill="none">
		<path fill="#18b5a7" d="M1 4h9l7 8-6 4Z" />
		<path fill="#3a74f5" d="m2 19 9-5 6-9h6L12 21H4Z" />
		<path fill="#1155d8" d="m11 14 3-4 3 3-5 4Z" />
	</svg>
);
function Link(props: ProviderProps) {
	const r = resource(props.href);
	return (
		<Preview
			{...props}
			service={Titles}
			lookup={r?.url}
			site="飞书"
			icon={icon}
			summary={r?.summary || new URL(props.href).pathname}
		/>
	);
}
export default defineFacet((_, self) => linkProvider(self, { name: "feishu", match: feishu, component: Link }));
