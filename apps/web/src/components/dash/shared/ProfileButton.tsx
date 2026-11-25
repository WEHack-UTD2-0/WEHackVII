"use client";
import React from "react";
import Link from "next/link";
import { useUser, useClerk } from "@clerk/nextjs";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/shadcn/ui/dropdown-menu";
import { Button } from "@/components/shadcn/ui/button";

const MOBILE_NAV_LINKS = [
    { name: "About", href: "#about-wehack" },
    { name: "Sponsors", href: "#Sponsor" },
    { name: "Donations", href: "#Donations" },
    { name: "FAQ", href: "#FAQ" },
    { name: "MLH Conduct", href: "http://hackp.ac/coc", external: true },
    {
        name: "Hackerpack",
        href: "https://app.notion.com/p/WEHack-2027-Hacker-Guide-4220c607311280c08f47c950299935ef?source=copy_link",
        external: true,
    },
];

export default function ProfileButton() {
    const { isSignedIn, user } = useUser();
    const { signOut } = useClerk();

    return (
        <DropdownMenu>
            {/* Hamburger Trigger: Transparent background, zero hover box */}
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    aria-label="Open navigation menu"
                    className="flex h-11 w-11 items-center justify-center p-0 bg-transparent hover:bg-transparent focus:bg-transparent active:bg-transparent focus:ring-0 focus-visible:ring-0 border-none shadow-none text-[#1A1C28]"
                >
                    <svg
                        className="h-6 w-6 stroke-current text-[#1A1C28]"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                className="z-50 w-64 rounded-xl border border-[#C5D9EB]/30 bg-[#1A1C28]/95 p-3 text-[#C5D9EB] shadow-2xl backdrop-blur-xl focus:outline-none"
            >
                {/* User Header when Logged In */}
                {isSignedIn && (
                    <div className="mb-2 border-b border-[#C5D9EB]/20 px-2 pb-2 pt-1">
                        <span
                            className="text-[11px] uppercase tracking-wider text-[#C5D9EB]/70"
                            style={{ fontFamily: "'Dela Gothic One', sans-serif" }}
                        >
                            Signed in as
                        </span>
                        <p
                            className="truncate text-sm font-semibold text-[#C5D9EB]"
                            style={{ fontFamily: "'Zen Maru Gothic', sans-serif" }}
                        >
                            {user?.primaryEmailAddress?.emailAddress}
                        </p>
                    </div>
                )}

                {/* Mobile Navigation Links */}
                <div className="flex flex-col space-y-1 lg:hidden">
                    {MOBILE_NAV_LINKS.map((link) => (
                        <DropdownMenuItem key={link.name} asChild>
                            <a
                                href={link.href}
                                target={link.external ? "_blank" : undefined}
                                rel={link.external ? "noopener noreferrer" : undefined}
                                className="block rounded-lg px-3 py-2 text-xs uppercase tracking-[0.06em] text-[#C5D9EB] transition-colors hover:bg-[#C5D9EB]/15 hover:text-[#C5D9EB] focus:bg-[#C5D9EB]/15 focus:text-[#C5D9EB] focus:outline-none"
                                style={{ 
                                    fontFamily: "'Dela Gothic One', sans-serif",
                                    fontWeight: 400,
                                }}
                            >
                                {link.name}
                            </a>
                        </DropdownMenuItem>
                    ))}
                    <div className="my-2 border-t border-[#C5D9EB]/20" />
                </div>

                {/* Actions: Register & Sign In / Sign Out */}
                <div className="flex flex-col space-y-2 pt-1">
                    
                    {/* Register Option - Dela Gothic One */}
                    <DropdownMenuItem asChild>
                        <Link
                            href="/register"
                            className="flex w-full items-center justify-center rounded-lg border border-[#C5D9EB]/30 bg-transparent px-3 py-2.5 text-center text-xs uppercase tracking-[0.06em] transition-all duration-150 hover:bg-[#C5D9EB]/20 hover:border-[#C5D9EB] focus:bg-[#C5D9EB]/20 focus:outline-none !text-[#C5D9EB]"
                            style={{ 
                                fontFamily: "'Dela Gothic One', sans-serif",
                                fontWeight: 400,
                                color: "#C5D9EB",
                            }}
                        >
                            Register
                        </Link>
                    </DropdownMenuItem>

                    {/* Sign In Option (when signed out) - Dela Gothic One */}
                    {!isSignedIn && (
                        <DropdownMenuItem asChild>
                            <Link
                                href="/sign-in"
                                className="flex w-full items-center justify-center rounded-lg border border-[#C5D9EB]/30 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.06em] transition-all duration-150 hover:bg-[#C5D9EB]/20 hover:border-[#C5D9EB] focus:bg-[#C5D9EB]/20 focus:outline-none !text-[#C5D9EB]"
                                style={{ 
                                    fontFamily: "'Dela Gothic One', sans-serif",
                                    fontWeight: 400,
                                    color: "#C5D9EB",
                                }}
                            >
                                Sign In
                            </Link>
                        </DropdownMenuItem>
                    )}

                    {/* Sign Out Option (when signed in) - Dela Gothic One */}
                    {isSignedIn && (
                        <DropdownMenuItem asChild>
                            <button
                                onClick={() => signOut()}
                                className="flex w-full items-center justify-center rounded-lg px-3 py-2 text-xs uppercase tracking-[0.06em] transition-all duration-150 hover:bg-[#C5D9EB]/20 focus:bg-[#C5D9EB]/20 focus:outline-none !text-[#C5D9EB]"
                                style={{ 
                                    fontFamily: "'Dela Gothic One', sans-serif",
                                    fontWeight: 400,
                                    color: "#C5D9EB",
                                }}
                            >
                                Sign Out
                            </button>
                        </DropdownMenuItem>
                    )}

                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}