"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const navLinks = [
	{ label: "Dashboard", href: "/dashboard" },
	{ label: "My Path", href: "/path/backend-development" },
	{ label: "Opportunities", href: "/opportunities" },
];

const fallbackUser = {
	fullName: "Alex Johnson",
	email: "alex@clerk.dev",
};

function isActivePath(pathname: string, href: string) {
	if (href === "/dashboard") return pathname === "/dashboard";
	return pathname.startsWith(href);
}

export function Navbar() {
	const pathname = usePathname();
	const [isProfileOpen, setIsProfileOpen] = useState(false);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const userName = useMemo(() => {
		if (fallbackUser.fullName) return fallbackUser.fullName;
		return "Roadmap User";
	}, []);

	const userEmail = fallbackUser.email;
	const userInitials = useMemo(() => {
		const words = userName.split(" ").filter(Boolean);
		return (words[0]?.[0] ?? "R") + (words[1]?.[0] ?? "M");
	}, [userName]);

	const handleSignOut = async () => {
		console.log("Sign out via Clerk");
	};

	return (
		<>
			<header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white">
				<div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
					<Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900">
						<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
							<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
								<path d="M4 12h7V4H4zM13 20h7v-8h-7zM13 10h7V4h-7zM4 20h7v-6H4z" />
							</svg>
						</span>
						Roadmap
					</Link>

					<nav className="hidden items-center gap-1 md:flex">
						{navLinks.map((item) => {
							const active = isActivePath(pathname, item.href);
							return (
								<Link
									key={item.label}
									href={item.href}
									className={`rounded-full px-4 py-2 text-sm font-medium ${active ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
										}`}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>

					<div className="flex items-center gap-4">
						<button
							type="button"
							className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-600"
							aria-label="Notifications"
						>
							<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
								<path d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5" />
								<path d="M10 17a2 2 0 104 0" />
							</svg>
							<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600" />
						</button>

						<div className="relative hidden sm:block">
							<button
								type="button"
								onClick={() => setIsProfileOpen((prev) => !prev)}
								className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-medium text-white"
							>
								{userInitials}
							</button>

							{isProfileOpen ? (
								<div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
									<div className="px-3 py-2">
										<p className="text-sm border-b pb-2 font-medium text-slate-900">{userName}</p>
										<p className="text-xs text-slate-500">{userEmail}</p>
									</div>
									<div className="space-y-1">
										<Link href="/profile" className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
											My Profile
										</Link>
										<Link href="/profile?tab=settings" className="block rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
											Settings
										</Link>
									</div>
									<div className="my-1 border-t border-slate-200" />
									<button
										type="button"
										onClick={handleSignOut}
										className="block w-full rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
									>
										Sign Out
									</button>
								</div>
							) : null}
						</div>

						<Button
							variant="ghost"
							className="sm:hidden text-slate-600"
							onClick={() => setIsMobileOpen(true)}
							aria-label="Open menu"
						>
							<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
								<path d="M4 6h16M4 12h16M4 18h16" />
							</svg>
						</Button>
					</div>
				</div>
			</header>
			<div className="h-16" aria-hidden />

			{isMobileOpen ? (
				<div className="fixed inset-0 z-50 sm:hidden">
					<button
						type="button"
						onClick={() => setIsMobileOpen(false)}
						className="absolute inset-0 bg-slate-900/50"
						aria-label="Close menu overlay"
					/>
					<div className="absolute right-0 top-0 h-full w-64 bg-white p-4 shadow-xl">
						<div className="mb-6 flex justify-end">
							<Button variant="ghost" onClick={() => setIsMobileOpen(false)}>✕</Button>
						</div>
						<nav className="space-y-1">
							{navLinks.map((item) => {
								const active = isActivePath(pathname, item.href);
								return (
									<Link
										key={item.label}
										href={item.href}
										onClick={() => setIsMobileOpen(false)}
										className={`block rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
											}`}
									>
										{item.label}
									</Link>
								);
							})}
						</nav>
					</div>
				</div>
			) : null}
		</>
	);
}
