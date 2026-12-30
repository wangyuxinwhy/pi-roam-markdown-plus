import { useState, useEffect, useRef } from "react";
import { Popover } from "@earendil-works/elanor-react";
import type { Entry } from "./contract.ts";
import { inline, urlOf } from "./links.ts";
import css from "./book.module.css";
const paths = {
	edit: "m15 5 4 4 M4 20l4.5-1L20 7.5a2.83 2.83 0 0 0-4-4L5 14.5 4 20Z",
	feedback: "M8 18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-5l-5 4v-4Z M8 9h8m-8 4h5",

	close: "M6 6l12 12M6 18 18 6",

	audio: "M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12",
	arrow: "M5 19 19 5M6 5h13v13",
	plus: "M4 12h16M12 4v16",
};
export function Glyph({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.65"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d={paths[name]} />
		</svg>
	);
}

function Voice({ text }: { text: string }) {
	const [status, set] = useState("idle"),
		current = useRef<SpeechSynthesisUtterance | null>(null);
	useEffect(() => {
		window.speechSynthesis?.getVoices();
		return () => {
			current.current = null;
		};
	}, []);
	function play() {
		const synth = window.speechSynthesis;
		if (!synth || !window.SpeechSynthesisUtterance) {
			set("missing");
			return;
		}
		if (current.current) return;
		// No remote TTS fallback and no global cancel: the page may be reading something else.
		const voices = synth.getVoices().filter((v) => v.localService && /^en[-_]/i.test(v.lang));
		const voice = voices.find((v) => /^en[-_]US/i.test(v.lang)) ?? voices[0];
		if (!voice) {
			set("missing");
			return;
		}
		const utter = new SpeechSynthesisUtterance(text);
		utter.voice = voice;
		utter.lang = voice.lang;
		utter.rate = 0.86;
		current.current = utter;
		set("speaking");
		const finish = (status: string) => {
			if (current.current === utter) {
				current.current = null;
				set(status);
			}
		};
		utter.onend = () => finish("idle");
		utter.onerror = () => finish("missing");
		try {
			synth.speak(utter);
			window.setTimeout(() => finish("idle"), 15000);
		} catch {
			finish("missing");
		}
	}
	return (
		<>
			<button
				type="button"
				data-gloss-voice=""
				aria-label={"朗读 " + text}
				aria-busy={status === "speaking"}
				title={"朗读 " + text}
				className={css.icon}
				onClick={play}
			>
				<Glyph name="audio" size={16} />
			</button>
			{status === "missing" && <small role="status">本机英语语音不可用</small>}
		</>
	);
}
function Link({ label, url, external = false }: { label: string; url: string; external?: boolean }) {
	const href = urlOf(url);
	if (!href) return label;
	return (
		<a href={href} target="_blank" rel="noopener noreferrer" title={href}>
			{label}
			{external && <Glyph name="arrow" size={12} />}
		</a>
	);
}
export function Description({ text }: { text: string }) {
	return <>{inline(text).map((piece, i) => (typeof piece === "string" ? piece : <Link key={i} {...piece} />))}</>;
}
export function Card({ entry, act }: { entry: Entry; act?: ((mode: "edit" | "feedback") => void) | undefined }) {
	const { term, translation, ipa, pronunciation, definition, links } = entry;
	return (
		<Popover.Popup className={css.tip} data-gloss-tip="">
			<div className={css.cap}>
				<div className={css.names}>
					<Popover.Title className={css.title}>{term}</Popover.Title>
					{translation && <small>{translation}</small>}
					{!ipa && pronunciation && <Voice text={pronunciation} />}
				</div>
				{act && (
					<div className={css.actions}>
						{(["edit", "feedback"] as const).map((mode) => {
							const label = mode === "edit" ? "查看 / 修订" : "反馈";
							return (
								<Popover.Close
									key={mode}
									aria-label={label}
									title={label}
									className={css.icon}
									data-gloss-action={mode}
									onClick={() => act(mode)}
								>
									<Glyph name={mode} size={15} />
								</Popover.Close>
							);
						})}
					</div>
				)}
			</div>
			{ipa && (
				<div className={css.phonetic}>
					<span lang="en">{ipa}</span>
					<Voice text={pronunciation || term} />
				</div>
			)}
			<Popover.Description className={css.description}>
				<Description text={definition} />
			</Popover.Description>
			{!!links?.length && (
				<div className={css.references}>
					{links.map((item, i) => (
						<Link key={i} {...item} external />
					))}
				</div>
			)}
		</Popover.Popup>
	);
}
