import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";

const user = { name: "Alex" };

const activeTrack = {
	name: "Backend Development",
	completedMilestones: 3,
	totalMilestones: 8,
	estimatedTimeRemaining: "14 hours remaining",
};

const nextMilestone = {
	title: "Authentication and Authorization",
	description:
		"Implement secure login flows with JWT, route protection, and role-based access control.",
};

const unlockedOpportunities = [
	{
		type: "Internship",
		title: "Backend Engineer Intern",
		organization: "CloudForge",
		deadline: "May 10, 2026",
		url: "#",
	},
	{
		type: "Hackathon",
		title: "Scale Systems Weekend",
		organization: "DevSprint",
		deadline: "May 21, 2026",
		url: "#",
	},
	{
		type: "Hackathon",
		title: "Serverless Build Day",
		organization: "StackGrid",
		deadline: "June 2, 2026",
		url: "#",
	},
];

const stats = [
	{ label: "Milestones Completed", value: "3" },
	{ label: "Resources Viewed", value: "12" },
	{ label: "Opportunities Unlocked", value: "5" },
	{ label: "Day Streak", value: "7 🔥" },
];

const upcomingMilestones = [
	{
		title: "Authentication and Authorization",
		status: "In Progress",
		estimatedHours: "5 hrs",
		cta: "Continue",
		href: "/milestone/4",
	},
	{
		title: "Validation and Error Handling",
		status: "Next",
		estimatedHours: "4 hrs",
		cta: "Start",
		href: "/milestone/5",
	},
	{
		title: "Database Indexing and Performance",
		status: "Queued",
		estimatedHours: "6 hrs",
		cta: "Start",
		href: "/milestone/6",
	},
];

const recentActivity = [
	{ title: "Finished: HTTP Methods Deep Dive", time: "2 hours ago" },
	{ title: "Viewed: Express Middleware Patterns", time: "Yesterday" },
	{ title: "Solved: API Pagination Challenge", time: "2 days ago" },
];

export default function DashboardPage() {
	const progressPercent = Math.round(
		(activeTrack.completedMilestones / activeTrack.totalMilestones) * 100,
	);
	const today = new Intl.DateTimeFormat("en-US", {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric",
	}).format(new Date());

	const badgeClass = (status: string) => {
		if (status === "In Progress") return "bg-blue-100 text-blue-700";
		if (status === "Next") return "bg-emerald-100 text-emerald-700";
		return "bg-slate-100 text-slate-700";
	};

	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<Sidebar />
				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
						<h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
							Welcome back, {user.name} 👋
						</h1>
						<p className="text-sm text-slate-600">{today}</p>
					</header>

					<section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
						{stats.map((item) => (
							<Card key={item.label}>
								<CardContent className="space-y-1 p-5">
									<p className="text-2xl font-semibold text-slate-900">{item.value}</p>
									<p className="text-sm text-slate-600">{item.label}</p>
								</CardContent>
							</Card>
						))}
					</section>

					<Card>
						<CardHeader className="space-y-4">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-900">
									{activeTrack.name}
								</span>
								<p className="text-sm text-slate-600">{activeTrack.estimatedTimeRemaining}</p>
							</div>
							<div className="space-y-2">
								<div className="flex items-center justify-between text-sm text-slate-600">
									<span>
										{activeTrack.completedMilestones} of {activeTrack.totalMilestones} milestones complete
									</span>
									<span>{progressPercent}%</span>
								</div>
								<Progress value={progressPercent} />
							</div>
							<div>
								<CardTitle className="text-xl">{nextMilestone.title}</CardTitle>
								<CardDescription className="mt-1">{nextMilestone.description}</CardDescription>
							</div>
						</CardHeader>
						<CardContent>
							<Link href="/path/backend-development">
								<Button>Continue Learning →</Button>
							</Link>
						</CardContent>
					</Card>

					<div className="grid gap-6 lg:grid-cols-3">
						<section className="space-y-4 lg:col-span-2">
							<h2 className="text-lg font-semibold text-slate-900 sm:text-xl">Upcoming Milestones</h2>
							<div className="space-y-3">
								{upcomingMilestones.map((milestone) => (
									<Card key={milestone.title}>
										<CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
											<div className="space-y-2">
												<div className="flex flex-wrap items-center gap-2">
													<p className="font-medium text-slate-900">{milestone.title}</p>
													<span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${badgeClass(milestone.status)}`}>
														{milestone.status}
													</span>
												</div>
												<p className="text-sm text-slate-600">Estimated {milestone.estimatedHours}</p>
											</div>
											<Link href={milestone.href}>
												<Button variant={milestone.cta === "Continue" ? "default" : "outline"}>
													{milestone.cta}
												</Button>
											</Link>
										</CardContent>
									</Card>
								))}
							</div>
						</section>

						<aside className="space-y-4">
							<Card>
								<CardHeader>
									<CardTitle className="text-xl">Unlocked Opportunities</CardTitle>
								</CardHeader>
								<CardContent className="space-y-3">
									{unlockedOpportunities.map((opportunity) => (
										<div key={opportunity.title} className="rounded-lg border border-slate-200 p-3">
											<span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
												{opportunity.type}
											</span>
											<p className="mt-2 text-sm font-medium text-slate-900">{opportunity.title}</p>
											<p className="text-sm text-slate-600">{opportunity.organization}</p>
											<p className="mt-1 text-xs text-slate-500">Deadline: {opportunity.deadline}</p>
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
									<CardTitle className="text-xl">Recent Activity</CardTitle>
								</CardHeader>
								<CardContent className="space-y-3">
									{recentActivity.map((item) => (
										<div key={item.title} className="rounded-lg border border-slate-200 p-3">
											<p className="text-sm font-medium text-slate-900">{item.title}</p>
											<p className="text-xs text-slate-500">{item.time}</p>
										</div>
									))}
								</CardContent>
							</Card>
						</aside>
					</div>
				</div>
			</div>
		</main>
	);
}
