"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Progress } from "@/components/ui/progress";

type SidebarMode = "default" | "tracks";

type SidebarProps = {
	mode?: SidebarMode;
	currentTrack?: string;
};

const navItems = [
	{ label: "Dashboard", href: "/dashboard", icon: HomeIcon },
	{ label: "My Path", href: "/path/backend-development", icon: MapIcon },
	{ label: "Milestones", href: "/milestone/3", icon: CheckIcon },
	{ label: "Opportunities", href: "/opportunities", icon: BriefcaseIcon },
	{ label: "Profile", href: "/settings", icon: UserIcon },
];

function isActive(pathname: string, href: string) {
	if (href === "/dashboard") return pathname === href;
	return pathname.startsWith(href);
}

export function Sidebar() {
	const pathname = usePathname();
	const progress = 37;

	return <SidebarContent pathname={pathname} progress={progress} />;
}

function SidebarContent({ pathname, progress }: { pathname: string; progress: number }) {
	return (
		<>
			<aside className="hidden md:block md:w-64">
				<div className="fixed bottom-0 left-0 top-16 z-30 flex h-full w-64 flex-col border-r border-slate-200 bg-white p-4">
					<div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
						<p className="text-xs font-semibold uppercase tracking-wider text-slate-500">My Path</p>
						<div className="mt-2 space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span className="font-medium text-slate-900">Backend Development</span>
								<span className="text-slate-500">{progress}%</span>
							</div>
							<Progress value={progress} />
						</div>
					</div>

					<nav className="flex-1 space-y-1">
						{navItems.map((item) => {
							const Icon = item.icon;
							const active = isActive(pathname, item.href);

							return (
								<Link
									key={item.label}
									href={item.href}
									className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${active
										? "bg-slate-100 text-slate-900"
										: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
										}`}
								>
									<Icon />
									{item.label}
								</Link>
							);
						})}
					</nav>
				</div>
			</aside>
		</>
	);
}

const trackItems = [
	{ label: "Backend Development", href: "/path/backend-development" },
	{ label: "Frontend Development", href: "/path/frontend-development" },
	{ label: "DSA & Interviews", href: "/path/dsa-and-interviews" },
	{ label: "Machine Learning", href: "/path/machine-learning" },
];

export function SidebarWithMode({ mode = "default", currentTrack }: SidebarProps) {
	const pathname = usePathname();
	const progress = 37;
	const trackLabel =
		trackItems.find((item) => item.href.endsWith(currentTrack ?? ""))?.label ??
		"Backend Development";

	if (mode === "tracks") {
		return (
			<aside className="hidden md:block md:w-64">
				<div className="fixed bottom-0 left-0 top-16 z-30 flex h-full w-64 flex-col border-r border-slate-200 bg-white p-4">
					<div className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
						<p className="text-xs font-semibold uppercase tracking-wider text-slate-500">My Path</p>
						<div className="mt-2 space-y-2">
							<div className="flex items-center justify-between text-sm">
								<span className="font-medium text-slate-900">{trackLabel}</span>
								<span className="text-slate-500">{progress}%</span>
							</div>
							<Progress value={progress} />
						</div>
					</div>

					<nav className="flex-1 space-y-1">
						{trackItems.map((item) => {
							const active = pathname === item.href;
							return (
								<Link
									key={item.label}
									href={item.href}
									className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${active
										? "bg-slate-100 text-slate-900"
										: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
										}`}
								>
									<MapIcon />
									{item.label}
								</Link>
							);
						})}
					</nav>
				</div>
			</aside>
		);
	}

	return <SidebarContent pathname={pathname} progress={progress} />;
}

function HomeIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
			<polyline points="9 22 9 12 15 12 15 22" />
		</svg>
	);
}

function MapIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
			<line x1="9" y1="3" x2="9" y2="18" />
			<line x1="15" y1="6" x2="15" y2="21" />
		</svg>
	);
}

function CheckIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
			<polyline points="22 4 12 14.01 9 11.01" />
		</svg>
	);
}

function BriefcaseIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
			<path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
		</svg>
	);
}

function UserIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
			<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
			<circle cx="12" cy="7" r="4" />
		</svg>
	);
}
