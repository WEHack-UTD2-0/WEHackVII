import { getAllNavItems } from "@/lib/utils/server/redis";
import {
	DropdownMenuItem,
	DropdownMenuSeparator,
} from "@/components/shadcn/ui/dropdown-menu";
import Link from "next/link";
import { currentUser } from "@clerk/nextjs";
import { getUser } from "db/functions";

const NAV_LINKS = [
	{ name: "Sponsors", href: "/#Sponsor" },
	{ name: "FAQ", href: "/#FAQ" },
	{ name: "MLH Conduct", href: "http://hackp.ac/coc", external: true },
];

export default async function MobileNavBarLinks() {
	await getAllNavItems();
	const user = await currentUser();
	const registrationIsComplete =
		user != null && (await getUser(user.id)) != undefined;

	return (
		<div className="cursor-pointer lg:hidden">
			<DropdownMenuSeparator />

			{NAV_LINKS.map((link) => (
				<DropdownMenuItem key={link.name} asChild className="cursor-pointer">
					{link.external ? (
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className="block h-full w-full"
						>
							{link.name}
						</a>
					) : (
						<Link href={link.href} className="block h-full w-full">
							{link.name}
						</Link>
					)}
				</DropdownMenuItem>
			))}

			<DropdownMenuSeparator />

			<DropdownMenuItem asChild className="cursor-pointer font-semibold">
				{user ? (
					<Link
						href={registrationIsComplete ? "/dash" : "/register"}
						className="block h-full w-full"
					>
						{registrationIsComplete ? "Dashboard" : "Complete Registration"}
					</Link>
				) : (
					<Link href="/register" className="block h-full w-full">
						Register
					</Link>
				)}
			</DropdownMenuItem>
		</div>
	);
}

export const runtime = "edge";
export const revalidate = 30;