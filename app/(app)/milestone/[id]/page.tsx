"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";

type ResourceType = "Video" | "Article" | "Problem";

type Resource = {
	id: string;
	type: ResourceType;
	title: string;
	platform: string;
	estimatedDuration: string;
	url: string;
};

const milestoneDetails = {
	breadcrumb: "Backend Path → Milestone 3: REST APIs with Node.js",
	title: "REST APIs with Node.js",
	description:
		"Build structured REST endpoints with Express, apply validation, return consistent responses, and practice handling production-like API edge cases.",
	estimatedHours: "6 hours",
	difficulty: "Intermediate",
};

const resources: Resource[] = [
	{
		id: "r1",
		type: "Video",
		title: "Build REST APIs with Express",
		platform: "YouTube",
		estimatedDuration: "28 min",
		url: "#",
	},
	{
		id: "r2",
		type: "Article",
		title: "Express Routing Guide",
		platform: "MDN Docs",
		estimatedDuration: "22 min",
		url: "#",
	},
	{
		id: "r3",
		type: "Problem",
		title: "Design a URL Shortener API",
		platform: "LeetCode",
		estimatedDuration: "45 min",
		url: "#",
	},
	{
		id: "r4",
		type: "Article",
		title: "HTTP Status Code Reference",
		platform: "MDN Docs",
		estimatedDuration: "16 min",
		url: "#",
	},
	{
		id: "r5",
		type: "Video",
		title: "Error Handling Middleware in Express",
		platform: "YouTube",
		estimatedDuration: "24 min",
		url: "#",
	},
];

const opportunities = [
	{
		type: "Hackathon",
		title: "Backend API Sprint",
		organizer: "DevSprint",
		deadline: "May 24, 2026",
		url: "#",
	},
	{
		type: "Internship",
		title: "Node.js Backend Intern",
		organizer: "CloudForge",
		deadline: "June 1, 2026",
		url: "#",
	},
];

const upNext = {
	title: "Milestone 4: Authentication and Authorization",
	preview: "Secure your API with JWT auth, protected routes, and role-based permissions.",
};

function typeBadgeClass(type: ResourceType) {
	if (type === "Video") return "bg-red-100 text-red-700";
	if (type === "Article") return "bg-blue-100 text-blue-700";
	return "bg-amber-100 text-amber-700";
}

export default function MilestoneDetailPage() {
	const [done, setDone] = useState<Record<string, boolean>>({ r1: true, r2: true });
	const [showToast, setShowToast] = useState(false);

	const viewedCount = useMemo(
		() => resources.filter((resource) => done[resource.id]).length,
		[done],
	);
	const allViewed = viewedCount === resources.length;
	const progressPercent = Math.round((viewedCount / resources.length) * 100);

	useEffect(() => {
		if (!showToast) return;
		const timeout = window.setTimeout(() => setShowToast(false), 2200);
		return () => window.clearTimeout(timeout);
	}, [showToast]);

	const toggleDone = (resourceId: string) => {
		setDone((prev) => ({ ...prev, [resourceId]: !prev[resourceId] }));
	};

	const handleMarkMilestoneComplete = () => {
		if (!allViewed) return;
		setShowToast(true);
	};

	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<Sidebar />

				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<p className="text-sm text-slate-600">{milestoneDetails.breadcrumb}</p>

					<div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
					<section className="space-y-6 lg:col-span-2">
						<header className="space-y-3">
							<h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
								{milestoneDetails.title}
							</h1>
							<p className="text-sm leading-relaxed text-slate-600 sm:text-base">
								{milestoneDetails.description}
							</p>
							<div className="flex flex-wrap items-center gap-2 text-sm">
								<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
									Estimated: {milestoneDetails.estimatedHours}
								</span>
								<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-900">
									{milestoneDetails.difficulty}
								</span>
							</div>
						</header>

						<div className="space-y-4">
							<h2 className="text-lg font-semibold text-slate-900 sm:text-xl">Resources</h2>
							<div className="space-y-3">
								{resources.map((resource) => {
									const isChecked = Boolean(done[resource.id]);

									return (
										<Card key={resource.id} className={isChecked ? "border-slate-300" : ""}>
											<CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
												<div className="space-y-2">
													<span
														className={`inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-medium ${typeBadgeClass(resource.type)}`}
													>
														{resource.type}
													</span>
													<h3 className="text-base font-medium text-slate-900">{resource.title}</h3>
													<p className="text-sm text-slate-600">{resource.platform}</p>
													<p className="text-sm text-slate-700">
														Estimated duration: <span className="font-medium">{resource.estimatedDuration}</span>
													</p>
												</div>

												<div className="flex flex-col items-start gap-3 sm:items-end">
													<Link
														href={resource.url}
														target="_blank"
														rel="noreferrer"
													>
														<Button variant="outline">Open</Button>
													</Link>

													<label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
														<input
															type="checkbox"
															checked={isChecked}
															onChange={() => toggleDone(resource.id)}
															className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
														/>
														Mark as done
													</label>
												</div>
											</CardContent>
										</Card>
									);
								})}
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-sm text-slate-700">
								{viewedCount} of {resources.length} resources completed
							</p>
							<Progress value={progressPercent} />
						</div>

						<div className="pt-2">
							<Button disabled={!allViewed} onClick={handleMarkMilestoneComplete}>
								Mark Milestone Complete
							</Button>
						</div>
					</section>

					<aside className="space-y-4">
						<Card>
							<CardHeader>
								<CardTitle className="text-xl">Your Progress</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								<div className="flex justify-center">
									<div
										className="grid h-24 w-24 place-items-center rounded-full"
										style={{
											background: `conic-gradient(#0f172a ${progressPercent * 3.6}deg, #e2e8f0 0deg)`,
										}}
									>
										<div className="grid h-16 w-16 place-items-center rounded-full bg-slate-50 text-sm font-semibold text-slate-900">
											{progressPercent}%
										</div>
									</div>
								</div>
								<p className="text-center text-sm text-slate-700">
									{viewedCount} of {resources.length} resources completed
								</p>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className="text-xl">Opportunities Unlocked</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								{opportunities.map((opportunity) => (
									<div key={opportunity.title} className="rounded-lg border border-slate-200 p-3">
										<p className="text-xs font-medium uppercase tracking-wide text-slate-500">
											{opportunity.type}
										</p>
										<p className="mt-1 text-sm font-medium text-slate-900">{opportunity.title}</p>
										<p className="text-sm text-slate-600">{opportunity.organizer}</p>
										<p className="text-xs text-slate-500">Deadline: {opportunity.deadline}</p>
										<Link
											href={opportunity.url}
											className="mt-2 inline-flex text-sm font-medium text-slate-900 underline-offset-4 hover:underline"
										>
											Apply
										</Link>
									</div>
								))}
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className="text-xl">Up Next</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								<p className="text-sm font-medium text-slate-900">{upNext.title}</p>
								<p className="text-sm text-slate-600">{upNext.preview}</p>
								<Button variant="outline">Preview</Button>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className="text-xl">Need Help?</CardTitle>
							</CardHeader>
							<CardContent className="space-y-2">
								<Link href="#" className="block text-sm font-medium text-slate-900 underline-offset-4 hover:underline">
									Join Community Discord
								</Link>
								<Link href="#" className="block text-sm font-medium text-slate-900 underline-offset-4 hover:underline">
									Search Stack Overflow
								</Link>
								<Link href="#" className="block text-sm font-medium text-slate-900 underline-offset-4 hover:underline">
									Read Official Docs
								</Link>
							</CardContent>
						</Card>
					</aside>
				</div>

					{showToast ? (
						<div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
							Milestone Complete! 🎉
						</div>
					) : null}
			</div>
			</div>
		</main>
	);
}
