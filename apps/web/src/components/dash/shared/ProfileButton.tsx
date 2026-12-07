import c from "config";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/shadcn/ui/dropdown-menu";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
} from "@/components/shadcn/ui/avatar";
import { Button } from "@/components/shadcn/ui/button";
import { auth, SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import DefaultDropdownTrigger from "@/components/dash/shared/DefaultDropDownTrigger";
import MobileNavBarLinks from "@/components/shared/MobileNavBarLinks";
import { getUser } from "db/functions";
import { clientLogOut } from "@/lib/utils/server/user";

export default async function ProfileButton() {
	const clerkUser = await auth();
	const { userId } = clerkUser;

	if (!userId) {
		return (
			<DropdownMenu modal={false}>
				<DropdownMenuTrigger
					asChild
					className="border-transparent bg-transparent hover:border-transparent hover:bg-transparent"
				>
					<Button className="relative rounded-full border-transparent bg-transparent hover:bg-transparent">
						<DefaultDropdownTrigger />
					</Button>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					style={{ backgroundColor: "#00072D", color: "#C5D9EB" }}
					className="mt-2 w-44 border-[1.5px] border-[#538FDD] !bg-[#00072D] !text-[#C5D9EB] shadow-[3px_3px_0px_#538FDD] sm:w-48 lg:w-52"
					align="end"
					forceMount
				>
					<DropdownMenuGroup>
						<DropdownMenuItem asChild className="cursor-pointer font-semibold">
							<Link href="/sign-in">Sign In</Link>
						</DropdownMenuItem>
						<DropdownMenuItem asChild className="cursor-pointer font-semibold">
							<Link href="/register">Register</Link>
						</DropdownMenuItem>

						<MobileNavBarLinks />

						<DropdownMenuSeparator className="bg-[#538FDD]/25" />
						<DropdownMenuItem asChild className="cursor-pointer">
							<Link href="/bug-report">Report a Bug</Link>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
		);
	}

	let user = undefined;
	try {
		user = await getUser(userId);
	} catch (error) {
		console.error("ProfileButton getUser error:", error);
	}

	if (!user) {
		return (
			<DropdownMenu modal={false}>
				<DropdownMenuTrigger
					asChild
					className="border-transparent bg-transparent hover:border-transparent hover:bg-transparent"
				>
					<Button className="relative rounded-full border-transparent focus-visible:ring-transparent focus-visible:ring-offset-transparent">
						<DefaultDropdownTrigger />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					style={{ backgroundColor: "#00072D", color: "#C5D9EB" }}
					className="mt-2 w-48 border-[1.5px] border-[#538FDD] !bg-[#00072D] !text-[#C5D9EB] shadow-[3px_3px_0px_#538FDD] sm:w-52"
					align="end"
					forceMount
				>
					<DropdownMenuGroup>
						<DropdownMenuItem asChild className="cursor-pointer font-semibold">
							<Link href="/register">Complete Registration</Link>
						</DropdownMenuItem>
						<MobileNavBarLinks />
						<DropdownMenuSeparator className="bg-[#538FDD]/25" />
						<DropdownMenuItem asChild className="cursor-pointer">
							<Link href="/bug-report">Report a Bug</Link>
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator className="bg-[#538FDD]/25" />
					<SignOutButton signOutCallback={clientLogOut}>
						<DropdownMenuItem className="cursor-pointer text-red-400 hover:!bg-destructive hover:text-white">
							Sign out
						</DropdownMenuItem>
					</SignOutButton>
				</DropdownMenuContent>
			</DropdownMenu>
		);
	}

	const isAdminOrSuperAdmin = ["admin", "super_admin"].includes(user.role);

	return (
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="relative h-8 w-8 rounded-full border-[1.5px] border-[#00072D] p-0"
				>
					<Avatar className="h-8 w-8">
						<AvatarImage src={user.profilePhoto} alt={user.firstName} />
						<AvatarFallback className="bg-[#C5D9EB] font-bold text-[#00072D]">
							{user.firstName.charAt(0) + user.lastName.charAt(0)}
						</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				style={{ backgroundColor: "#00072D", color: "#C5D9EB" }}
				className="mt-2 w-48 border-[1.5px] border-[#538FDD] !bg-[#00072D] !text-[#C5D9EB] shadow-[3px_3px_0px_#538FDD] sm:w-52"
				align="end"
				forceMount
			>
				<DropdownMenuLabel className="break-words font-normal">
					<div className="flex flex-col space-y-1">
						<p
							style={{ color: "#EFB5D5" }}
							className="text-base font-bold leading-none !text-[#EFB5D5]"
						>
							{`${user.firstName} ${user.lastName}`}
						</p>
						<p
							style={{ color: "#538FDD" }}
							className="text-xs font-medium leading-none !text-[#538FDD]"
						>
							@{user.hackerTag}
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator className="bg-[#538FDD]/25" />
				<DropdownMenuGroup>
					<DropdownMenuItem asChild className="cursor-pointer">
						<a href="/">Home</a>
					</DropdownMenuItem>
					{isAdminOrSuperAdmin && (
						<DropdownMenuItem asChild className="cursor-pointer">
							<Link href="/rsvp">RSVP</Link>
						</DropdownMenuItem>
					)}
					<DropdownMenuItem asChild className="cursor-pointer font-semibold">
						<Link href="/dash">Dashboard</Link>
					</DropdownMenuItem>
					<DropdownMenuItem asChild className="cursor-pointer">
						<Link href={`/@${user.hackerTag}`}>Profile</Link>
					</DropdownMenuItem>
					{isAdminOrSuperAdmin && (
						<>
							<DropdownMenuItem asChild className="cursor-pointer">
								<Link href="/dash/pass">Event Pass</Link>
							</DropdownMenuItem>
							<DropdownMenuItem asChild className="cursor-pointer">
								<a href={c.links.discord} target="_blank" rel="noopener noreferrer">
									Discord
								</a>
							</DropdownMenuItem>
							<DropdownMenuItem asChild className="cursor-pointer">
								<a href={c.links.guide} target="_blank" rel="noopener noreferrer">
									Hacker Pack
								</a>
							</DropdownMenuItem>
						</>
					)}

					{["admin", "super_admin", "volunteer"].includes(user.role) && (
						<>
							<DropdownMenuSeparator className="bg-[#538FDD]/25" />
							<DropdownMenuItem
								asChild
								style={{ color: "#538FDD" }}
								className="cursor-pointer font-semibold !text-[#538FDD]"
							>
								<Link href="/admin">Admin</Link>
							</DropdownMenuItem>
						</>
					)}

					<MobileNavBarLinks />

					<DropdownMenuSeparator className="bg-[#538FDD]/25" />
					<DropdownMenuItem asChild className="cursor-pointer">
						<Link href="/bug-report">Report a Bug</Link>
					</DropdownMenuItem>
					<DropdownMenuItem asChild className="cursor-pointer">
						<Link href="/settings">Settings</Link>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator className="bg-[#538FDD]/25" />
				<SignOutButton signOutCallback={clientLogOut}>
					<DropdownMenuItem className="cursor-pointer text-red-400 hover:!bg-destructive hover:text-white">
						Sign out
					</DropdownMenuItem>
				</SignOutButton>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}