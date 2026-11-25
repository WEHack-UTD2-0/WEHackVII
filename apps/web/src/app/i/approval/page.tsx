import c from "config";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/shadcn/ui/button";

export default function Page() {
	return (
		<div className="min-h-dvh w-full bg-[#00072D] text-[#C5D9EB]">
			{/* Top Navigation Brand Logo Bar */}
			<div className="z-50 w-full pt-6">
				<div className="relative top-0 z-50 h-16 w-full">
					<div className="mx-auto grid h-full w-full max-w-7xl grid-flow-col grid-cols-2 px-2 sm:px-6 lg:max-w-full lg:px-8">
						<div className="col-span-3 flex items-center justify-start gap-x-5 pl-4 md:pl-0">
							<Link
								href="/"
								className="mr-5 flex items-center gap-x-2 transition-transform duration-200 hover:scale-105"
							>
								<Image
									src="/img/static/images/WEMart%2027'%20logo.png"
									alt={`${c.hackathonName} 2027 Logo`}
									width={76}
									height={76}
									className="object-contain drop-shadow-[0_0_10px_rgba(197,217,235,0.65)]"
								/>
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Main Center-Aligned Confirmation Card */}
			<main className="flex min-h-[calc(100dvh-5.5rem)] w-full flex-col items-center justify-center px-4 py-10 text-center sm:px-6">
				<div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-y-6 rounded-2xl border-2 border-[#538FDD] bg-[#060F38] p-8 shadow-[0_0_40px_rgba(83,143,221,0.2)] md:p-12">
					{/* Status Pill */}
					<span
						className="rounded-full border border-[#EFB5D5] bg-[#EFB5D5]/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#EFB5D5]"
						style={{ fontFamily: "'IBM Plex Mono', monospace" }}
					>
						Application Submitted • April 17–18, 2027
					</span>

					{/* Header Title */}
					<h1
						className="text-3xl font-black tracking-wide text-[#FFFDF7] md:text-5xl"
						style={{
							fontFamily:
								"'Dela Gothic One', 'Zen Maru Gothic', sans-serif",
							textShadow: "2px 2px 0px #538FDD",
						}}
					>
						Thank You for Registering!
					</h1>

					{/* Styled Separator Line */}
					<div className="my-1 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#538FDD] via-[#EFB5D5] to-[#E4DFAA]" />

					{/* Confirmation Copy */}
					<p
						className="text-base font-medium leading-relaxed text-[#C5D9EB] md:text-lg"
						style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
					>
						Your registration for{" "}
						<span className="font-bold text-[#E4DFAA]">
							{c.hackathonName} 2027: A Trip to WEMart
						</span>{" "}
						has been submitted! Our team is reviewing applications
						and we will send out decisions via email soon.
					</p>

					{/* Action Button */}
					<div className="mt-4 flex w-full flex-col justify-center gap-4 sm:flex-row">
						<Link href="/">
							<Button
								className="w-full rounded-xl bg-[#538FDD] px-8 py-6 text-base font-bold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:bg-[#EFB5D5] hover:text-[#00072D] sm:w-auto"
								style={{
									fontFamily:
										"'Zen Maru Gothic', sans-serif",
								}}
							>
								Go Home
							</Button>
						</Link>
					</div>

					{/* Support Footer */}
					<p
						className="mt-2 text-xs text-[#C5D9EB]/75 sm:text-sm"
						style={{ fontFamily: "'IBM Plex Mono', monospace" }}
					>
						Questions? Reach out to us at{" "}
						<a
							href={`mailto:${c.issueEmail}`}
							className="font-bold text-[#E4DFAA] underline decoration-[#EFB5D5] underline-offset-4 hover:text-[#EFB5D5]"
						>
							{c.issueEmail}
						</a>
					</p>
				</div>
			</main>
		</div>
	);
}

export const runtime = "edge";