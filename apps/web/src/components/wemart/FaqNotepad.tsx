"use client";

import React, { useState } from "react";
import { faqs as faqData } from "./content";

const sansFont = { style: { fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" } };
const plexMono = { style: { fontFamily: "'IBM Plex Mono', monospace" } };

const INK = "#4a3a30";
const PAPER = "#FBF5E3";
const ring: React.CSSProperties = {
	width: 10,
	height: 10,
	borderRadius: "50%",
	background: "#fff",
	border: `2px solid ${INK}`,
};

export default function FaqNotepad() {
	const [open, setOpen] = useState<Record<number, boolean>>({});
	const total = faqData.length;
	const checkedCount = Object.values(open).filter(Boolean).length;

	const toggle = (i: number) => {
		setOpen((prev) => ({
			...prev,
			[i]: !prev[i],
		}));
	};

	return (
		<section
			id="faq"
			style={{
				padding: "clamp(40px,6vh,72px) 20px",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: 36,
				color: INK,
			}}
		>
			{/* Aisle sign in #EDD0E0 */}
			<div
				style={{
					display: "inline-flex",
					alignItems: "center",
					gap: "clamp(10px,1vw,16px)",
					background: "#EDD0E0",
					padding: "clamp(8px,.9vw,14px) clamp(14px,1.5vw,24px)",
					borderRadius: 8,
					border: `1.8px solid ${INK}`,
					boxShadow: "0 4px 7px rgba(74,58,48,.28)",
				}}
			>
				<span
					style={{
						...plexMono.style,
						fontWeight: 500,
						fontSize: "clamp(10px,.85vw,14px)",
						background: "#fff",
						color: "#76aecc",
						padding: "3px 7px",
						borderRadius: 3,
					}}
				>
					AISLE 04
				</span>
				<span
					style={{
						...sansFont.style,
						fontWeight: 800,
						fontSize: "clamp(16px,1.6vw,26px)",
						letterSpacing: "0.03em",
					}}
				>
					SHOPPING LIST
				</span>
			</div>

			{/* Notepad, tilted slightly */}
			<div
				style={{
					width: "min(620px,100%)",
					display: "flex",
					flexDirection: "column",
					transform: "rotate(-1deg)",
				}}
			>
				{/* Binding strip with metal rings */}
				<div
					style={{
						height: 26,
						background: "#c5d9eb",
						border: `1.8px solid ${INK}`,
						borderRadius: "6px 6px 0 0",
						display: "flex",
						justifyContent: "space-evenly",
						alignItems: "center",
					}}
				>
					<span style={ring} />
					<span style={ring} />
					<span style={ring} />
				</div>

				{/* Ruled paper */}
				<div
					style={{
						background: PAPER,
						border: `1.8px solid ${INK}`,
						borderTop: "none",
						boxShadow: "8px 10px 7px rgba(74,58,48,.28)",
						padding: "22px 26px 30px",
						backgroundImage: "linear-gradient(transparent 39px,oklch(0.85 0.05 240) 39px 40px)",
						backgroundSize: "100% 40px",
						backgroundPosition: "0 12px",
					}}
				>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "baseline",
							gap: 10,
							marginBottom: 10,
						}}
					>
						<span style={{ ...sansFont.style, fontWeight: 800, fontSize: 32, lineHeight: 1 }}>
							shopping list (FAQ)
						</span>
						<span style={{ ...plexMono.style, fontWeight: 500, fontSize: 10, letterSpacing: ".12em" }}>
							{checkedCount}/{total} CHECKED
						</span>
					</div>

					<div style={{ display: "flex", flexDirection: "column" }}>
						{faqData.map(([q, a], i) => {
							const isChecked = !!open[i];
							return (
								<div key={i} style={{ display: "flex", flexDirection: "column" }}>
									<button
										type="button"
										onClick={() => toggle(i)}
										aria-expanded={isChecked}
										style={{
											...sansFont.style,
											fontWeight: 600,
											display: "flex",
											alignItems: "center",
											gap: 14,
											background: "none",
											border: "none",
											padding: 0,
											minHeight: 40,
											cursor: "pointer",
											textAlign: "left",
											fontSize: 21,
											color: INK,
										}}
									>
										<span
											style={{
												width: 22,
												height: 22,
												flex: "none",
												border: `1.8px solid ${INK}`,
												borderRadius: 4,
												display: "grid",
												placeItems: "center",
												background: isChecked ? "oklch(0.93 0.05 355)" : PAPER,
												transition: "background .2s ease",
											}}
										>
											{isChecked && (
												<span
													style={{
														...sansFont.style,
														fontWeight: 900,
														fontSize: 18,
														lineHeight: 1,
														color: "#7ba3d6",
														animation: "wm-pop .3s ease-out",
													}}
												>
													✓
												</span>
											)}
										</span>
										<span
											style={{
												textDecoration: isChecked ? "line-through" : "none",
												opacity: isChecked ? 0.72 : 1,
												transition: "opacity .2s ease",
											}}
										>
											{q}
										</span>
									</button>
									{isChecked && (
										<p
											style={{
												margin: "4px 0 12px 34px",
												fontSize: 15,
												lineHeight: 1.6,
												background: "oklch(0.97 0.04 95)",
												border: `2px solid ${INK}`,
												padding: "10px 12px",
												borderRadius: 4,
												animation: "wm-in .2s ease-out",
											}}
										>
											{a}
										</p>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}