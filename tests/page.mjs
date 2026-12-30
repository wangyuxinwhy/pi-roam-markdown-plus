import { BACKGROUND_CONTEXT as ctx, uuidv7, sessionOf } from "@earendil-works/pi-roam/v1";
import { SessionWorkspace, SessionControl } from "@earendil-works/pi-roam/v1/sessions";
import { makeWorkspace, Things } from "@earendil-works/pi-roam/v1/server";
import {
	openPage,
	owner,
	DESKTOP,
	TEST_MODEL_PROVIDER,
	testModelProvider,
} from "@earendil-works/pi-roam/v1/testing";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const demo =
	'用 shadcn 还是 Astryx？\n\n- 保留 **加粗**\n- 行内代码：`MDX`\n\n这里是 <Term ref="mdx">受限语法</Term>。' +
	(process.env.CORE_ONLY ? "\n\n<MissingBlock />" : "");
const plugins = [TEST_MODEL_PROVIDER];
if (process.env.CORE_ONLY) plugins.push(resolve("plugin/core"));
else if (!process.env.BASELINE) plugins.push(resolve("plugin"));
const page = await openPage({ plugins, as: owner, viewport: DESKTOP }, ctx);
try {
	const b = page.browser,
		server = page.server,
		by = page.as;
	const root = (fn) => server.host.root(fn, ctx);
	const pi = await root(async (c) => (await c.get(Things, {})).pi({}, c));
	const provider = await testModelProvider(server, { workspace: pi, by, script: [demo] }, ctx);
	const { workspace } = await root(async (c) =>
		makeWorkspace(
			await c.get(Things, {}),
			SessionWorkspace,
			{
				workspace: pi,
				name: "Markdown+",
				input: { model: { provider, model: "faux-1", thinking: "off" }, location: null },
				by: { kind: "person", person: by.person },
			},
			c,
		),
	);
	const session = sessionOf(workspace);
	await page.open("/at/w/" + workspace);
	await root(async (c) =>
		(await c.get(SessionControl, { session })).send(
			{ requestId: uuidv7(), text: "比较一下这两个设计系统。", author: by },
			c,
		),
	);
	const foot = "[data-transcript-answer-foot]";
	async function waitFor(expr) {
		for (let i = 0; i < 100; i++) {
			if (await b.evaluate(expr)) return;
			await new Promise((done) => setTimeout(done, 100));
		}
		throw new Error("Timeout: " + expr + " " + JSON.stringify(b.errors).slice(0, 200));
	}
	const count = (sel) => b.evaluate(`document.querySelectorAll(${JSON.stringify(sel)}).length`);
	const ready = () => waitFor(`!!document.querySelector('${foot}')`);
	const active = !process.env.BASELINE && !process.env.CORE_ONLY;

	if (active && process.env.SLOW) {
		await waitFor("!!document.querySelector('[data-plus-term=shadcn]')");
		assert.equal(await count(foot), 0);
		assert.equal(await count("[data-plus-term=mdx]"), 0);
	}
	await ready();
	const body = "[data-transcript-answer] [data-transcript-markdown]";
	assert.equal(await count(body + " [data-plus-term]"), active ? 3 : 0);
	assert.equal(await count(body + " li"), 2);
	assert.equal(await count(foot + " button"), 2);
	if (process.env.CORE_ONLY) {
		assert.match(
			await b.evaluate("document.querySelector('[data-transcript-markdown]').innerText"),
			/<MissingBlock/,
		);
		console.log("PASS: missing provider retains the unrecognized block");
	}
	if (active) {
		const r = await b.box("[data-plus-term=shadcn]");
		await b.call("Input.dispatchMouseEvent", { type: "mouseMoved", x: r.x + r.width / 2, y: r.y + r.height / 2 });
		await waitFor(`document.body.innerText.includes("允许直接编辑")`);
		console.log("PASS: term hover and native list");
		await b.call("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
		await new Promise((done) => setTimeout(done, 500));
	}
	await b.reload();
	await ready();
	assert.equal(await count(body + " [data-plus-term]"), active ? 3 : 0);
	await b.evaluate(
		"Object.defineProperty(navigator.clipboard,'writeText',{value:async t=>{window.copied=t}});true",
	);
	await b.evaluate(`document.querySelector('${foot} button').click();true`);
	await waitFor("typeof window.copied==='string'");
	assert.equal(await b.evaluate("window.copied"), demo);
	await b.evaluate(`document.querySelectorAll('${foot} button')[1].click();true`);
	await new Promise((done) => setTimeout(done, 350));
	assert.match(await b.evaluate("document.querySelector('[data-composer]').innerText"), /用 shadcn 还是 Astryx/);
	assert.deepEqual(b.errors, []);
	console.log("PASS: native chat, history, verbatim copy, no page errors");
} finally {
	await page.close(ctx);
}
