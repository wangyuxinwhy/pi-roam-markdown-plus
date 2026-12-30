import { collectedByKey, defineFacet } from "@earendil-works/pi-roam/v1";
import { Components, componentOf, useRegistry } from "@earendil-works/pi-roam/v1/web";
import { AnswerBody, type AnswerBodyProps } from "@earendil-works/pi-roam/v1/web/transcript";
import {
	markdownComponents,
	MarkdownBlock,
	MarkdownRoot,
	useMarkdownBlockOpen,
	useMarkdownBlocks,
	type MarkdownComponents,
	type MarkdownElementProps,
	type MarkdownProps,
} from "@earendil-works/elanor-markdown/react";
import type { AllowedTags } from "@earendil-works/elanor-markdown/core";
import { Component, cloneElement, isValidElement, createContext, use, useMemo, type ReactNode } from "react";
import { grouper, type Node } from "./blocks.ts";
import { Elements, type Definition, type Scope } from "./contract.web.ts";
import { transform } from "./inline.ts";
import { valid } from "./contract.ts";
import { permitted, type Catalog } from "./schema.ts";

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

const InLink = createContext(false);
function explicit(def: Definition) {
	const Render = def.component;
	return function Explicit({ attributes, children }: MarkdownElementProps) {
		const linked = use(InLink),
			growing = useMarkdownBlockOpen();
		if (
			linked ||
			growing ||
			!Array.isArray(children) ||
			!children.length ||
			!children.every((word) => typeof word === "string") ||
			!valid(def, attributes)
		)
			return children;
		return (
			<Boundary fallback={children}>
				<Render attributes={attributes}>{children}</Render>
			</Boundary>
		);
	};
}

function extend(host: MarkdownProps["components"], catalog: Catalog): Partial<MarkdownComponents> {
	const Paragraph = host?.paragraph ?? markdownComponents.paragraph;
	const Link = host?.link ?? markdownComponents.link;
	const elements = { ...host?.elements };
	const rules: Definition[] = [],
		live: Definition[] = [];
	for (const [name, def] of catalog)
		if (def.kind === "inline") {
			elements[name] = explicit(def);
			if (def.live) live.push(def);
			else if (def.match) rules.push(def);
		}
	function annotate(value: ReactNode, rules: Definition[]): ReactNode {
		if (Array.isArray(value)) return value.map((child) => annotate(child, rules));
		if (isValidElement<{ children: ReactNode }>(value) && value.type === "span" && value.key === "together")
			return cloneElement(value, {}, annotate(value.props.children, rules));
		if (typeof value !== "string" || !rules.length) return value;
		const nodes = transform(value, rules);
		if (!nodes.some((n) => n.type === "element")) return value;
		return nodes.map((node, i) => {
			if (node.type !== "element") return node.type === "text" ? node.value : null;
			const words = node.children.map((n) => (n.type === "text" ? n.value : null));
			const Inline = elements[node.name];
			return Inline ? (
				<Inline key={i} name={node.name} attributes={node.attributes}>
					{words}
				</Inline>
			) : (
				words
			);
		});
	}
	// Live sources subscribe inside the existing block, not in the renderer registry.
	function watch(value: ReactNode, index = 0, active = rules): ReactNode {
		const def = live[index],
			Source = def?.live;
		if (!Source) return annotate(value, active);
		return (
			<Boundary fallback={value}>
				<Source>{(match) => watch(value, index + 1, [...active, { ...def, match }])}</Source>
			</Boundary>
		);
	}
	function content(value: ReactNode, growing: boolean, linked: boolean) {
		if (growing || linked || (!live.length && !rules.length)) return value;
		// Leave mention runs contiguous for Pi's own path/chip matching.
		const pieces = [value].flat(3);
		if (
			pieces.some((x) =>
				typeof x === "string"
					? x.includes("@")
					: isValidElement(x) && (x.type === host?.mention || x.type === host?.fileReference),
			)
		)
			return value;
		return watch(value);
	}
	function wrap<P extends { children: ReactNode }>(Part: React.ComponentType<P>) {
		return function Augmented(props: P) {
			const growing = useMarkdownBlockOpen(),
				linked = use(InLink);
			return <Part {...props}>{content(props.children, growing, linked)}</Part>;
		};
	}
	return {
		...host,
		elements,
		link: (props) => (
			<InLink value={true}>
				<Link {...props} />
			</InLink>
		),
		paragraph: wrap(Paragraph),
		heading: wrap(host?.heading ?? markdownComponents.heading),
		strong: wrap(host?.strong ?? markdownComponents.strong),
		emphasis: wrap(host?.emphasis ?? markdownComponents.emphasis),
		listItem: wrap(host?.listItem ?? markdownComponents.listItem),
		tableCell: wrap(host?.tableCell ?? markdownComponents.tableCell),
	};
}
function draw(nodes: Node[], growing: unknown, scope: Scope): ReactNode {
	return nodes.map((node) => {
		const { block } = node,
			key = block.start;
		if (node.kind === "normal" || (node.kind === "element" && node.def.fromBlock && block === growing))
			return <MarkdownBlock key={key} block={block} open={block === growing} />;
		if (node.kind !== "element") return <code key={key}>{block.source.trimEnd()}</code>;
		const Render = node.def.component;
		const children = node.children ? draw(node.children, growing, scope) : undefined;
		return (
			<Boundary key={key} fallback={children ?? <code>{block.source.trimEnd()}</code>}>
				<Render scope={scope} attributes={node.attributes}>
					{children}
				</Render>
			</Boundary>
		);
	});
}
function Body({
	text,
	writing,
	group,
	scope,
}: Pick<MarkdownProps, "text" | "writing"> & { scope: Scope; group: ReturnType<typeof grouper> }) {
	const { settled, open, growing } = useMarkdownBlocks(text, { writing });
	return draw(group([...settled, ...open], writing), growing, scope);
}
function Enhanced({ markdown, session, conversation }: AnswerBodyProps) {
	const { text, writing, ...options } = markdown;
	const registry = useRegistry(Elements);
	const catalog = useMemo(
		() =>
			new Map(
				Array.from(registry ?? [], ([name, { value }]) => [name, value] as const).filter(([, def]) =>
					permitted(def),
				),
			),
		[registry],
	);
	const group = useMemo(() => grouper(catalog), [catalog]);
	const tags = useMemo(() => {
		const additions: Record<string, string[]> = {};
		for (const [tag, def] of catalog) if (def.kind === "inline") additions[tag] = Object.keys(def.schema);
		return Object.assign({}, options.allowedTags, additions) satisfies AllowedTags;
	}, [catalog, options.allowedTags]);
	const components = useMemo(() => extend(options.components, catalog), [catalog, options.components]);
	return (
		<MarkdownRoot {...options} components={components} allowedTags={tags}>
			<Body scope={{ session, conversation }} text={text} writing={writing} group={group} />
		</MarkdownRoot>
	);
}
function Answer(props: AnswerBodyProps) {
	const { BuiltIn, markdown } = props;
	return (
		<Boundary fallback={<BuiltIn {...markdown} />}>
			<Enhanced {...props} />
		</Boundary>
	);
}
export default defineFacet((host, self) => {
	host.serve(Elements, {
		compose: (table, { report }) => collectedByKey<Definition>(table, (def) => def.name.toLowerCase(), report),
	});
	self.contribute(Components, [componentOf(AnswerBody, Answer)]);
});
