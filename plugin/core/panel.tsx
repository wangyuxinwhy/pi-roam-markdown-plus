// Private layout for the built-in embeds. Not an element, registry or host API.
import { IconButton } from "@earendil-works/elanor-react";
import { Menu, MoreHorizIcon, RestartAltIcon, ExpandLessIcon, ExpandMoreIcon } from "@earendil-works/pi-roam/v1/web";
import { useEffect, useRef, useState, useId, type ReactNode } from "react";
import css from "./panel.module.css";

type Props = {
	icon: ReactNode;
	label: string;
	title: string;
	meta?: string | undefined;
	actions?: ReactNode;
	menu: ReactNode;
	children: ReactNode;
	height?: number | undefined;
	onCollapse?: () => void;
	copy: { value: string; label: string };
};
export function Panel({ icon, label, title, meta, actions, menu, children, height, onCollapse, copy }: Props) {
	const [closed, collapse] = useState(false);
	const [custom, resize] = useState<number>();
	const [notice, notify] = useState("");
	const [measured, measure] = useState(0);
	const body = useRef<HTMLDivElement>(null);
	const id = useId();
	const start = useRef<{ y: number; height: number; pointer: number; before: number | undefined } | undefined>(
		undefined,
	);
	const current = custom ?? height;
	useEffect(() => {
		if (current !== undefined || closed || !body.current) return;
		const observer = new ResizeObserver(([entry]) => {
			if (entry) measure(Math.round(entry.contentRect.height));
		});
		observer.observe(body.current);
		return () => observer.disconnect();
	}, [current, closed]);
	useEffect(() => {
		if (notice) {
			const timer = setTimeout(() => notify(""), 1600);
			return () => clearTimeout(timer);
		}
	}, [notice]);
	function toggle() {
		if (!closed) onCollapse?.();
		collapse(!closed);
	}
	async function copyValue() {
		try {
			await navigator.clipboard.writeText(copy.value);
			notify("已复制");
		} catch {
			notify("复制失败");
		}
	}
	function reset() {
		resize(undefined);
	}
	function change(h: number) {
		resize(Math.max(1, Math.min(4096, Math.round(h))));
	}
	const action = closed ? "展开内容" : "收起内容";
	return (
		<section className={css.panel} data-md-panel="" aria-label={label}>
			<div className={css.header}>
				<button
					type="button"
					className={css.heading}
					onClick={toggle}
					aria-expanded={!closed}
					aria-controls={id}
					title={title}
					data-md-toggle=""
				>
					{icon}
					<bdi>{label}</bdi>
					{meta && meta !== label && <small>{meta}</small>}
				</button>
				{notice && <small role="status">{notice}</small>}
				{!closed && actions}
				<IconButton
					hierarchy="tertiary"
					aria-label={action}
					aria-controls={id}
					aria-expanded={!closed}
					title={action}
					onClick={toggle}
				>
					{closed ? <ExpandMoreIcon /> : <ExpandLessIcon />}
				</IconButton>
				<Menu.Root>
					<Menu.Trigger
						render={<IconButton hierarchy="tertiary" />}
						aria-label={"更多操作 · " + label}
						title="更多操作"
						data-md-panel-menu=""
					>
						<MoreHorizIcon />
					</Menu.Trigger>
					<Menu.Portal>
						<Menu.Positioner align="end">
							<Menu.Popup>
								{menu}
								<Menu.Item onClick={copyValue} data-md-copy-ref="">
									{copy.label}
								</Menu.Item>
								{custom !== undefined && (
									<Menu.Item icon={<RestartAltIcon />} onClick={reset} data-md-reset="">
										恢复初始高度{height ? ` · ${height} px` : ""}
									</Menu.Item>
								)}
							</Menu.Popup>
						</Menu.Positioner>
					</Menu.Portal>
				</Menu.Root>
			</div>
			<div
				id={id}
				hidden={closed}
				ref={body}
				data-md-body=""
				className={css.body}
				style={{ height: current, maxHeight: current === undefined ? "min(55vh, 26rem)" : undefined }}
			>
				{children}
			</div>
			{!closed && (
				<div
					className={css.grip}
					role="separator"
					aria-label="调整内容高度"
					aria-controls={id}
					aria-orientation="horizontal"
					tabIndex={0}
					aria-valuemin={0}
					aria-valuemax={4096}
					aria-valuenow={current ?? measured}
					aria-valuetext={current ? `${current} px` : "自动"}
					title="拖动或用上下方向键调整高度，双击恢复"
					onPointerDown={(e) => {
						if (e.button !== 0 || !e.isPrimary || !body.current) return;
						e.currentTarget.setPointerCapture(e.pointerId);
						start.current = {
							y: e.clientY,
							height: body.current.getBoundingClientRect().height,
							pointer: e.pointerId,
							before: custom,
						};
					}}
					onPointerMove={(e) => {
						const d = start.current;
						if (d?.pointer === e.pointerId && e.currentTarget.hasPointerCapture(e.pointerId))
							change(d.height + e.clientY - d.y);
					}}
					onLostPointerCapture={() => {
						start.current = undefined;
					}}
					onPointerCancel={() => {
						if (start.current) resize(start.current.before);
						start.current = undefined;
					}}
					onDoubleClick={reset}
					onKeyDown={(e) => {
						if (e.key === "Enter" || e.key === "Home") {
							e.preventDefault();
							reset();
						} else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
							e.preventDefault();
							change(
								(body.current?.getBoundingClientRect().height ?? 0) +
									(e.key === "ArrowDown" ? 1 : -1) * (e.shiftKey ? 80 : 24),
							);
						}
					}}
				/>
			)}
		</section>
	);
}
