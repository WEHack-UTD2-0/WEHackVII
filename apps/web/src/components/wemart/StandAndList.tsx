import React from "react";
import "./wemart.css";
import Magazines from "./Magazines";
import FaqNotepad from "./FaqNotepad";

// Magazine stand followed by the shopping list (FAQ),
// dropped into the main landing page. The components are unchanged from the WEmart page.
const FONTS =
	"https://fonts.googleapis.com/css2?family=Yusei+Magic&family=Zen+Maru+Gothic:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500;600&family=Pinyon+Script&family=Nunito:ital,wght@0,600;0,700;0,800;0,900;1,900&family=Barlow+Condensed:wght@500;600&display=swap";

export default function StandAndList() {
	return (
		<div className="wemart-embed">
			<link rel="stylesheet" href={FONTS} />
			<Magazines />
			<div id="FAQ">
				<FaqNotepad />
			</div>
		</div>
	);
}