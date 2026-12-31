import { method, obj, type plugin, Server, str } from "@earendil-works/pi-roam/v1";
// Per-provider remote. Only a sanitized title, never a credential or raw service response.
export function titleService(provider: ReturnType<typeof plugin>) {
	return provider.remote("titles", {
		version: 1,
		params: {},
		hostAddress: () => Server(),
		admission: obj({}),
		methods: { lookup: method(obj({ url: str({ max: 512 }) }), str({ max: 240 })) },
	});
}
