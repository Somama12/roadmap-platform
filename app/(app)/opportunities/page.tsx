"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type OpportunityType = "Internships" | "Hackathons" | "Open Source Projects";

type Opportunity = {
	id: string;
	type: OpportunityType;
	title: string;
	organization: string;
	location: string;
	isRemote?: boolean;
	tags: string[];
	deadline: string;
	avatarClass: string;
	url: string;
};

const filters = ["All", "Internships", "Hackathons", "Open Source Projects"] as const;
type Filter = (typeof filters)[number];

const unlockedOpportunities: Opportunity[] = [
	{
		id: "u1",
		type: "Internships",
		title: "Backend Engineer Intern",
		organization: "CloudForge",
		location: "Bengaluru",
		tags: ["Node.js", "MongoDB", "REST APIs"],
		deadline: "Closes Apr 30",
		avatarClass: "bg-blue-600",
		url: "#",
	},
	{
		id: "u2",
		type: "Internships",
		title: "Platform Developer Intern",
		organization: "Nexa Labs",
		location: "Remote",
		isRemote: true,
		tags: ["TypeScript", "PostgreSQL", "Docker"],
		deadline: "Closes May 4",
		avatarClass: "bg-indigo-600",
		url: "#",
	},
	{
		id: "u3",
		type: "Hackathons",
		title: "Scale Systems Weekend",
		organization: "DevSprint",
		location: "Remote",
		isRemote: true,
		tags: ["Backend", "Caching", "Redis"],
		deadline: "Closes May 8",
		avatarClass: "bg-purple-600",
		url: "#",
	},
	{
		id: "u4",
		type: "Hackathons",
		title: "API Buildathon 2026",
		organization: "HackHub",
		location: "Mumbai",
		tags: ["Express", "API Design", "Testing"],
		deadline: "Closes May 12",
		avatarClass: "bg-violet-600",
		url: "#",
	},
	{
		id: "u5",
		type: "Open Source Projects",
		title: "Contribute to Fastify Plugin",
		organization: "Fastify Org",
		location: "Remote",
		isRemote: true,
		tags: ["Node.js", "Open Source", "TypeScript"],
		deadline: "Closes May 18",
		avatarClass: "bg-emerald-600",
		url: "#",
	},
	{
		id: "u6",
		type: "Open Source Projects",
		title: "Improve Prisma DX Docs",
		organization: "Prisma",
		location: "Remote",
		isRemote: true,
		tags: ["Docs", "Databases", "GitHub"],
		deadline: "Closes May 20",
		avatarClass: "bg-green-600",
		url: "#",
	},
	{
		id: "u7",
		type: "Internships",
		title: "Junior API Reliability Intern",
		organization: "StackGrid",
		location: "Pune",
		tags: ["Observability", "Node.js", "Kubernetes"],
		deadline: "Closes May 24",
		avatarClass: "bg-cyan-600",
		url: "#",
	},
	{
		id: "u8",
		type: "Hackathons",
		title: "Serverless Build Day",
		organization: "Cloud Guild",
		location: "Remote",
		isRemote: true,
		tags: ["AWS", "Lambda", "API Gateway"],
		deadline: "Closes May 26",
		avatarClass: "bg-fuchsia-600",
		url: "#",
	},
];

const lockedOpportunities: Opportunity[] = [
	{
		id: "l1",
		type: "Internships",
		title: "Backend Security Intern",
		organization: "SecureLayer",
		location: "Hyderabad",
		tags: ["JWT", "Security", "Node.js"],
		deadline: "Closes Jun 1",
		avatarClass: "bg-slate-500",
		url: "#",
	},
	{
		id: "l2",
		type: "Hackathons",
		title: "Distributed Systems Challenge",
		organization: "InfraLabs",
		location: "Remote",
		isRemote: true,
		tags: ["Scalability", "Queues", "Design"],
		deadline: "Closes Jun 3",
		avatarClass: "bg-slate-500",
		url: "#",
	},
	{
		id: "l3",
		type: "Open Source Projects",
		title: "Contribute to API Lint Rules",
		organization: "OpenAPI Tools",
		location: "Remote",
		isRemote: true,
		tags: ["OpenAPI", "Linting", "TypeScript"],
		deadline: "Closes Jun 6",
		avatarClass: "bg-slate-500",
		url: "#",
	},
	{
		id: "l4",
		type: "Internships",
		title: "Backend Performance Intern",
		organization: "ByteScale",
		location: "Delhi",
		tags: ["Profiling", "Redis", "PostgreSQL"],
		deadline: "Closes Jun 9",
		avatarClass: "bg-slate-500",
		url: "#",
	},
];

function typeBadgeClass(type: OpportunityType) {
	if (type === "Internships") return "bg-blue-100 text-blue-700";
	if (type === "Hackathons") return "bg-purple-100 text-purple-700";
	return "bg-emerald-100 text-emerald-700";
}

function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
	return (
		<Card>
			<CardHeader className="space-y-3 pb-3">
				<div className="flex items-center justify-between gap-2">
					<span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${typeBadgeClass(opportunity.type)}`}>
						{opportunity.type.slice(0, -1)}
					</span>
					<span className="inline-flex rounded-full bg--100 px-2.5 py-1 text-xs font-medium text-slate-600">
						{opportunity.isRemote ? "Remote" : opportunity.location}
					</span>
				</div>
				<div className="flex items-center gap-3">
					<div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white ${opportunity.avatarClass}`}>
						{opportunity.organization.charAt(0)}
					</div>
					<div>
						<CardTitle className="text-lg leading-tight text-slate-900">{opportunity.title}</CardTitle>
						<p className="text-sm text-slate-600">{opportunity.organization}</p>
					</div>
				</div>
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex flex-wrap gap-2">
					{opportunity.tags.slice(0, 3).map((tag) => (
						<span key={tag} className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
							{tag}
						</span>
					))}
				</div>
				<p className="text-sm text-slate-600">{opportunity.deadline}</p>
				<Link href={opportunity.url} className="inline-flex">
					<Button className="w-full">Apply Now →</Button>
				</Link>
			</CardContent>
		</Card>
	);
}

function LockedOpportunityCard({ opportunity }: { opportunity: Opportunity }) {
	return (
		<div className="relative">
			<div className="pointer-events-none absolute inset-0 z-10 rounded-xl bg-white/65 backdrop-blur-[1.5px]" />
			<div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-xl">
				<span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white">
					<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
						<rect x="5" y="11" width="14" height="10" rx="2" />
						<path d="M8 11V8a4 4 0 118 0v3" />
					</svg>
				</span>
				<p className="text-sm font-medium text-slate-700">Complete Milestone 4 to unlock</p>
			</div>
			<div className="opacity-70">
				<OpportunityCard opportunity={opportunity} />
			</div>
		</div>
	);
}

export default function OpportunitiesPage() {
	const [activeFilter, setActiveFilter] = useState<Filter>("All");
	const [query, setQuery] = useState("");

	const filteredUnlocked = useMemo(() => {
		const q = query.trim().toLowerCase();

		return unlockedOpportunities.filter((item) => {
			const filterMatches = activeFilter === "All" || item.type === activeFilter;
			const queryMatches =
				q.length === 0 ||
				item.title.toLowerCase().includes(q) ||
				item.organization.toLowerCase().includes(q) ||
				item.tags.some((tag) => tag.toLowerCase().includes(q));

			return filterMatches && queryMatches;
		});
	}, [activeFilter, query]);

	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<Sidebar />

				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<header className="space-y-2">
						<h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Opportunities</h1>
						<p className="text-sm text-slate-600 sm:text-base">
							Matched to your Backend Development track and progress
						</p>
					</header>

					<section className="space-y-3">
						<div className="flex flex-wrap gap-2">
							{filters.map((filter) => (
								<button
									key={filter}
									type="button"
									onClick={() => setActiveFilter(filter)}
									className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
										activeFilter === filter
											? "bg-slate-900 text-white"
											: "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
									}`}
								>
									{filter}
								</button>
							))}
						</div>

						<div>
							<input
								type="text"
								value={query}
								onChange={(event) => setQuery(event.target.value)}
								placeholder="Search opportunities by keyword"
								className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-900/20 placeholder:text-slate-400 focus:ring-2"
							/>
						</div>
					</section>

					<section className="space-y-4">
						<h2 className="text-lg font-semibold text-slate-900 sm:text-xl">Unlocked</h2>
						{filteredUnlocked.length === 0 ? (
							<Card>
								<CardContent className="p-8 text-center text-sm text-slate-600">
									No opportunities match your current filters. Try a different filter or search keyword.
								</CardContent>
							</Card>
						) : (
							<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
								{filteredUnlocked.map((opportunity) => (
									<OpportunityCard key={opportunity.id} opportunity={opportunity} />
								))}
							</div>
						)}
					</section>

					<section className="space-y-4">
						<h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
							Unlock by completing more milestones
						</h2>
						<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
							{lockedOpportunities.map((opportunity) => (
								<LockedOpportunityCard key={opportunity.id} opportunity={opportunity} />
							))}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
