// ✏️ All editable WEmart content lives here. Update this file each year.

/** Doors open (countdown target on the storefront sticker). */
export const EVENT_START = "2027-04-11T09:00:00-05:00";
export const NEXT_YEAR = "2027";

// ---------- Photos ----------
// Every photo box has an id. Add a path here (files go in apps/web/public/...) to show
// a real photo instead of the striped placeholder, e.g.
//   "officer-0": "/img/wemart/officers/president.jpg",
//   "team-0": "/img/wemart/teams/tech.jpg",
//   "mag-2026-cover": "/img/wemart/mags/2026-cover.jpg",   (and -p1 for the inside photo)
export const photos: Record<string, string> = {
	// Issue viewer: first page (cover) of each back issue
	"mag-2026-cover": "/img/wemart/issues/2026-cover.jpg", // Night at the Museum poster
	"mag-2025-cover": "/img/wemart/issues/2025-cover.jpg", // Timeless Moments Await flyer
	"mag-2024-cover": "/img/wemart/issues/2024-cover.jpg", // Enchanted to be Here logo
	"mag-2023-cover": "/img/wemart/issues/2023-cover.jpg", // Adventure is Out There backdrop
	"mag-2022-cover": "/img/wemart/issues/2022-cover.jpg", // The Future is Now registration post
	"mag-2020-cover": "/img/wemart/issues/2020-cover.png", // Robotics logo (transparent, 300×300)
	"mag-2026-p1": "/img/wemart/issues/2026-photo.jpg", // group photo
	"mag-2025-p1": "/img/wemart/issues/2025-photo.jpg", // group photo
	"mag-2024-p1": "/img/wemart/issues/2024-photo.jpg", // group photo
	"mag-2023-p1": "/img/wemart/issues/2023-photo.jpg", // group photo
	"mag-2022-p1": "/img/wemart/issues/2022-photo.jpg", // group photo
	"mag-2020-p1": "/img/wemart/issues/2020-photo.jpg", // group photo
};
// Cover art that is a logo on a transparent background: shown without the outlined frame,
// centred and no larger than the file itself.
export const unframedCovers = new Set(["mag-2020-cover"]);

// ---------- 02 Ice cream / Officers ----------
export const officers: { name: string; role: string; flavor: string }[] = [
	{ name: "Name Here", role: "President", flavor: "¢100" },
	{ name: "Name Here", role: "Vice President", flavor: "¢100" },
	{ name: "Name Here", role: "Tech Lead", flavor: "¢80" },
	{ name: "Name Here", role: "Design Lead", flavor: "¢80" },
	{ name: "Name Here", role: "Marketing", flavor: "¢80" },
	{ name: "Name Here", role: "Logistics", flavor: "¢80" },
	{ name: "Name Here", role: "Sponsorship", flavor: "¢80" },
	{ name: "Name Here", role: "Outreach", flavor: "¢80" },
];

// ---------- 03 Capsule toys / Sponsors ----------
export const sponsorTiers: { label: string; color: string; w: number; dome: number; fs: number; names: string[] }[] = [
	{ label: "GOLD", color: "#EBD08A", w: 210, dome: 140, fs: 22, names: ["Verizon", "CBRE"] },
	{ label: "SILVER", color: "oklch(0.91 0.02 260)", w: 190, dome: 120, fs: 19, names: ["Capital One"] },
	{ label: "BRONZE", color: "oklch(0.87 0.06 50)", w: 165, dome: 96, fs: 15, names: ["HCSC", "CodePath", "State Farm", "North Highland", "DFW ATW", "Axxess"] },
];

// ---------- 04 Magazines / Past WEHacks ----------
// NEWEST FIRST, exactly 6: one per magazine in the stand illustration (row by row, left then
// right). Volume numbers count down automatically. `blurb` and `facts` fill the editor's letter
// (second page of the viewer). Counts and sponsors are from each year's Devpost.
// There was no full WEHack in 2021 (only "Springboard", a small online practice event).
/** How a cover's title is lettered in the issue viewer, matching that magazine on the stand. */
export type Lettering = "museum" | "timeless" | "enchanted" | "adventure" | "future" | "robotics";

// `bg` and `lettering` match each magazine's look in magazine-stand.png.
export const magazines: {
	year: string;
	title: string;
	bg: string;
	lettering: Lettering;
	line: string;
	headline: string;
	blurb: string;
	facts: [string, string][];
}[] = [
	{
		year: "2026", title: "Night at the Museum", bg: "#f6e3ee", lettering: "museum", line: "After-hours exhibits", headline: "Night at the Museum",
		blurb: "WEHack turned into a museum for one night. Hackers used history and tech to “learn from the past, improve the present, and inspire the future.” The doors opened with “The museum is now open!” and the night had workshops on ethical hacking, system design, and cybersecurity.",
		facts: [
			["Hackers", "301 participants"],
			["Sponsors", "State Farm, CBRE, Fidelity, Capital One"],
		],
	},
	{
		year: "2025", title: "Timeless Moments Await", bg: "#c5d9eb", lettering: "timeless", line: "Moments worth keeping", headline: "Timeless Moments Await",
		blurb: "This year was about time. Teams drew on the past, present, and future to build connections, make everyday life better, and open up new possibilities. New tracks also brought in business and design.",
		facts: [
			["Hackers", "256 participants"],
			["Tracks", "BizTech with Women in Technology & Business, Design Time with the UX Club, plus challenges from Verizon, CBRE, Capital One"],
		],
	},
	{
		year: "2024", title: "Enchanted to be Here", bg: "#c5d9eb", lettering: "enchanted", line: "Apps that captivate", headline: "Enchanted to be Here",
		blurb: "2024 was a storybook year. The theme pulled from fairy tales, folklore, and mythology. Sponsor challenges ranged from using gen AI to catch insurance fraud to improving onboarding for new UTD engineering students.",
		facts: [
			["Hackers", "145 participants · $3,580 in prizes"],
			["Sponsors", "L3Harris, State Farm, CBRE"],
		],
	},
	{
		year: "2023", title: "Adventure is Out There", bg: "#f6f2cb", lettering: "adventure", line: "Travel, risk, bold ideas", headline: "Adventure is Out There",
		blurb: "2023 was all about adventure: travel, taking risks, and bold, creative new ideas.",
		facts: [
			["Hackers", "303 participants · $2,845 in prizes"],
			["Sponsors", "Toyota, State Farm, CBRE, L3Harris, JP Morgan & Chase, Axxess"],
		],
	},
	{
		year: "2022", title: "The Future is Now", bg: "#f6f2cb", lettering: "future", line: "Innovate, make change", headline: "The Future is Now",
		blurb: "This was WEHack’s first year back on campus. Hackers built for electric vehicles with Toyota, apps around State Farm’s “Here to help life go right,” and data tools for CBRE.",
		facts: [
			["Hackers", "69 participants · $9,220 in prizes"],
			["Sponsors", "Toyota, State Farm, Match, Texas Instruments, CBRE, AT&T, JPMorgan Chase"],
		],
	},
	{
		year: "2020", title: "Robotics", bg: "#feebf6", lettering: "robotics", line: "Inaugural issue · hardware + software", headline: "Robotics",
		blurb: "This is where it all started. WEHack began as UTD’s first hackathon for women and non-binary people, and it was fully online. The robotics theme asked teams to tackle a current problem in the robotics industry.",
		facts: [
			["Hackers", "83 participants · $8,023 in prizes"],
			["Sponsors", "Toyota, Axxess, Celanese, Raytheon Technologies, Match, Qorvo, CoreLogic"],
		],
	},
];

// The magazine stand illustration (files in apps/web/public/img/wemart/).
// A clean hover lift needs the art in layers. TODO(marketing): request
//   • magazine-stand-empty.png: the same 1000×1500 canvas with the six magazines removed
//   • six cover PNGs, each cropped to one magazine (newest first, same order as above)
// then fill in `empty` and `covers`. Until all of them are set, the page uses the flat
// illustration and lifts a cut-out of it on hover.
export const magazineStand = {
	flat: "/img/wemart/magazine-stand.png",
	empty: "",
	covers: ["", "", "", "", "", ""],
	// Clickable area over each magazine, in % of the 1000×1500 illustration [left, top, width, height].
	// Approximate. Check them by eye after any change to the art.
	spots: [
		[20.8, 16.9, 17.8, 16.3],
		[54.4, 16.9, 17.8, 16.3],
		[20.8, 36.7, 17.8, 16.3],
		[54.4, 36.7, 17.8, 16.3],
		[20.8, 56.3, 17.8, 16.3],
		[54.4, 56.3, 17.8, 16.3],
	] as [number, number, number, number][],
};

// ---------- 05 Shopping list / FAQ ----------
// [question, answer]. Add or remove freely; the checkbox count adjusts automatically.
export const faqs: [string, string][] = [
	["What is WEHack?", "A 24-hour hackathon centering women and gender-minority students. Build a project, learn something new, meet your people."],
	["Who can attend?", "Any current university student 18+ who identifies as a woman or gender minority. All majors welcome."],
	["How much does it cost?", "Nothing. Admission, food, swag and workshops are all free."],
	["I’ve never coded. Can I come?", "Yes. We run beginner workshops and have mentors on the floor all weekend."],
	["Do I need a team?", "No. Teams are up to 4 people, and we host team-forming at the start of the event."],
	["What should I bring?", "Student ID, laptop + charger, toiletries, and something comfy to sleep in."],
	["Will there be food?", "All meals and plenty of konbini-grade snacks, with dietary options."],
	["Where is it?", "Venue details coming soon. Check back or follow us on Instagram."],
];

// ---------- 07 Basket / Teams ----------
// Exactly 6 (the basket layout and scroll drop-in are built for 6 cards).
export const teams: { name: string; item1: string; item2: string; tilt: number }[] = [
	{ name: "Tech", item1: "Onigiri", item2: "Ramune", tilt: -3 },
	{ name: "Design", item1: "Melon pan", item2: "Pocky", tilt: 2 },
	{ name: "Marketing", item1: "Dango", item2: "Milk tea", tilt: -1.5 },
	{ name: "Logistics", item1: "Cup ramen", item2: "Onigiri", tilt: 2.5 },
	{ name: "Sponsorship", item1: "Mochi", item2: "Coffee", tilt: -2 },
	{ name: "Outreach", item1: "Taiyaki", item2: "Juice", tilt: 1.5 },
];