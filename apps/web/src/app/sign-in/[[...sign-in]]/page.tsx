import { SignIn } from "@clerk/nextjs";

export default async function Page() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-[#00072D]">
			<SignIn />
		</div>
	);
}

export const runtime = "edge";