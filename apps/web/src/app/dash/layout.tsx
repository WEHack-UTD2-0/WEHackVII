import c from "config";
import Image from "next/image";
import { unstable_noStore as noStore } from "next/cache";
import { currentUser } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/shadcn/ui/button";
import DashNavItem from "@/components/dash/shared/DashNavItem";
import { redirect } from "next/navigation";
import ProfileButton from "@/components/shared/ProfileButton";
import ClientToast from "@/components/shared/ClientToast";

import { TRPCReactProvider } from "@/trpc/react";
import { getUser } from "db/functions";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface DashLayoutProps {
	children: React.ReactNode;
}

export default async function DashLayout({ children }: DashLayoutProps) {
	noStore();
	const clerkUser = await currentUser();

	if (!clerkUser) {
		return redirect("/sign-in");
	}

	let user = undefined;
	try {
		user = await getUser(clerkUser.id);
	} catch (error) {
		console.error("DashLayout getUser error:", error);
	}

	if (!user) {
		return redirect("/register");
	}

	if (
		(c.featureFlags.core.requireUsersApproval as boolean) === true &&
		user.isApproved === false &&
		user.role === "hacker"
	) {
		return redirect("/i/approval");
	}

	const dashPaths = Object.entries(c.dashPaths?.dash ?? {});

	return (
		<>
			<TRPCReactProvider>
				<ClientToast />
				<div className="grid h-16 w-full grid-cols-2 border-b border-[#538FDD]/30 bg-[#00072D] px-5 text-[#C5D9EB]">
					<div className="flex items-center gap-x-4">
						<Link href="/">
							<Image
								src={"/img/static/images/white wehack logo.png"}
								alt={c.hackathonName + " Logo"}
								width={32}
								height={32}
							/>
						</Link>

						<div className="h-[45%] w-[2px] rotate-[25deg] bg-[#538FDD]" />
						<h2 className="font-bold tracking-wide text-[#EFB5D5]">
							Dashboard
						</h2>
					</div>
					<div className="hidden items-center justify-end gap-x-4 md:flex">
						<Link href={"/"}>
							<Button
								variant={"outline"}
								className="border-[#538FDD] bg-[#00072D] text-[#C5D9EB] hover:bg-[#EFB5D5] hover:text-[#00072D]"
							>
								Home
							</Button>
						</Link>
						<Link href={c.links.guide} target="_blank">
							<Button
								variant={"outline"}
								className="border-[#538FDD] bg-[#00072D] text-[#C5D9EB] hover:bg-[#EFB5D5] hover:text-[#00072D]"
							>
								Hacker Pack
							</Button>
						</Link>
						<Link href={c.links.discord} target="_blank">
							<Button
								variant={"outline"}
								className="border-[#538FDD] bg-[#00072D] text-[#C5D9EB] hover:bg-[#EFB5D5] hover:text-[#00072D]"
							>
								Discord
							</Button>
						</Link>
						<ProfileButton />
					</div>
					<div className="flex items-center justify-end gap-x-4 md:hidden">
						<ProfileButton />
					</div>
				</div>
				{dashPaths.length > 0 && (
					<div className="flex h-12 w-full border-b border-[#538FDD]/30 bg-[#00072D] px-5 text-[#C5D9EB]">
						{dashPaths.map(([name, path]) => (
							<DashNavItem key={name} name={name} path={path} />
						))}
					</div>
				)}
				{children}
			</TRPCReactProvider>
		</>
	);
}

export const runtime = "edge";