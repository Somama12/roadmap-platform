import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/layout/navbar";
import { SidebarWithMode } from "@/components/layout/sidebar";

type MilestoneStatus = "completed" | "in-progress" | "locked";

type Milestone = {
	id: number;
	title: string;
	description: string;
	estimatedHours: number;
	resources: number;
	status: MilestoneStatus;
};

const milestonesByTrack: Record<string, Milestone[]> = {
	"backend-development": [
		{
			id: 1,
			title: "Foundations of APIs and HTTP",
			description: "Understand request-response flow, status codes, and REST architecture basics.",
			estimatedHours: 4,
			resources: 4,
			status: "completed",
		},
		{
			id: 2,
			title: "Node.js Runtime and Express Setup",
			description: "Set up your first backend project with routing, middleware, and environment config.",
			estimatedHours: 6,
			resources: 5,
			status: "completed",
		},
		{
			id: 3,
			title: "Database Modeling with PostgreSQL",
			description: "Design core entities, relationships, and migrations for reliable data storage.",
			estimatedHours: 7,
			resources: 4,
			status: "completed",
		},
		{
			id: 4,
			title: "Authentication and Authorization",
			description: "Implement secure login flows with tokens, route guards, and role-based access control.",
			estimatedHours: 8,
			resources: 5,
			status: "in-progress",
		},
		{
			id: 5,
			title: "Validation, Errors, and Observability",
			description: "Build input validation, centralized error handling, and meaningful request logging.",
			estimatedHours: 6,
			resources: 4,
			status: "locked",
		},
		{
			id: 6,
			title: "Caching and Performance",
			description: "Use caching patterns and profiling to improve API throughput and latency.",
			estimatedHours: 5,
			resources: 3,
			status: "locked",
		},
		{
			id: 7,
			title: "Testing and Quality Assurance",
			description: "Write unit and integration tests for critical backend workflows.",
			estimatedHours: 6,
			resources: 4,
			status: "locked",
		},
		{
			id: 8,
			title: "Production Deployment",
			description: "Deploy your backend with CI/CD, secrets management, and runtime monitoring.",
			estimatedHours: 7,
			resources: 4,
			status: "locked",
		},
	],
	"frontend-development": [
		{ id: 1, title: "HTML/CSS Refresh", description: "Structure pages and master responsive layouts.", estimatedHours: 4, resources: 4, status: "completed" },
		{ id: 2, title: "JavaScript Fundamentals", description: "Build confidence with modern JS patterns.", estimatedHours: 6, resources: 5, status: "completed" },
		{ id: 3, title: "React Components", description: "Compose reusable components and props patterns.", estimatedHours: 7, resources: 5, status: "completed" },
		{ id: 4, title: "State Management", description: "Handle local and shared state effectively.", estimatedHours: 6, resources: 4, status: "in-progress" },
		{ id: 5, title: "App Routing", description: "Build route structure and guarded pages.", estimatedHours: 5, resources: 3, status: "locked" },
		{ id: 6, title: "Performance Basics", description: "Optimize render paths and bundle size.", estimatedHours: 5, resources: 3, status: "locked" },
		{ id: 7, title: "Testing UI", description: "Add unit and integration tests for critical flows.", estimatedHours: 5, resources: 4, status: "locked" },
		{ id: 8, title: "Ship Frontend", description: "Deploy and monitor production behavior.", estimatedHours: 6, resources: 4, status: "locked" },
	],
	"dsa-and-interviews": [
		{ id: 1, title: "Big-O and Complexity", description: "Understand runtime and memory tradeoffs.", estimatedHours: 4, resources: 4, status: "completed" },
		{ id: 2, title: "Arrays and Strings", description: "Practice common patterns and edge cases.", estimatedHours: 6, resources: 5, status: "completed" },
		{ id: 3, title: "Linked Lists and Stacks", description: "Work with pointer and stack-based techniques.", estimatedHours: 6, resources: 4, status: "completed" },
		{ id: 4, title: "Binary Search", description: "Master sorted data and search strategies.", estimatedHours: 5, resources: 4, status: "in-progress" },
		{ id: 5, title: "Trees", description: "Traverse and solve recursive problems.", estimatedHours: 7, resources: 5, status: "locked" },
		{ id: 6, title: "Graphs", description: "Apply BFS/DFS and shortest-path concepts.", estimatedHours: 7, resources: 5, status: "locked" },
		{ id: 7, title: "Dynamic Programming", description: "Build intuition for subproblem optimization.", estimatedHours: 8, resources: 5, status: "locked" },
		{ id: 8, title: "Interview Simulation", description: "Run timed mocks and debrief performance.", estimatedHours: 5, resources: 3, status: "locked" },
	],
	"machine-learning": [
		{ id: 1, title: "Python for ML", description: "Refresh Python essentials for data workflows.", estimatedHours: 4, resources: 4, status: "completed" },
		{ id: 2, title: "Data Cleaning", description: "Prepare raw datasets for modeling.", estimatedHours: 6, resources: 5, status: "completed" },
		{ id: 3, title: "Feature Engineering", description: "Create and transform meaningful features.", estimatedHours: 6, resources: 4, status: "completed" },
		{ id: 4, title: "Model Training", description: "Train and evaluate baseline models.", estimatedHours: 8, resources: 5, status: "in-progress" },
		{ id: 5, title: "Hyperparameter Tuning", description: "Improve model quality with systematic tuning.", estimatedHours: 6, resources: 4, status: "locked" },
		{ id: 6, title: "Model Explainability", description: "Interpret and communicate model outputs.", estimatedHours: 5, resources: 3, status: "locked" },
		{ id: 7, title: "Deployment Basics", description: "Serve models with inference APIs.", estimatedHours: 7, resources: 4, status: "locked" },
		{ id: 8, title: "Monitoring in Production", description: "Track drift and model health over time.", estimatedHours: 6, resources: 4, status: "locked" },
	],
};

const trackMeta: Record<string, { name: string; description: string; difficulty: string }> = {
	"backend-development": {
		name: "Backend Development",
		description: "Master APIs, databases, authentication, testing, and deployment for production systems.",
		difficulty: "Intermediate",
	},
	"frontend-development": {
		name: "Frontend Development",
		description: "Build modern responsive interfaces with component architecture and performance best practices.",
		difficulty: "Beginner to Intermediate",
	},
	"dsa-and-interviews": {
		name: "DSA & Interviews",
		description: "Strengthen problem-solving skills and prepare for coding interviews step by step.",
		difficulty: "Intermediate",
	},
	"machine-learning": {
		name: "Machine Learning",
		description: "Go from data preparation to model training, evaluation, and practical deployment.",
		difficulty: "Intermediate",
	},
};

function StatusIndicator({ status }: { status: MilestoneStatus }) {
	if (status === "completed") {
		return (
			<span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600">
				<span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
					<svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
						<path d="M5 13l4 4L19 7" />
					</svg>
				</span>
				Completed
			</span>
		);
	}

	if (status === "in-progress") {
		return (
			<span className="inline-flex items-center gap-2 text-sm font-medium text-blue-600">
				<span className="relative flex h-5 w-5 items-center justify-center">
					<span className="absolute inline-flex h-4 w-4 animate-ping rounded-full bg-blue-400/50" />
					<span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-600" />
				</span>
				In Progress
			</span>
		);
	}

	return (
		<span className="inline-flex items-center gap-2 text-sm font-medium text-slate-500">
			<span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-500">
				<svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
					<rect x="5" y="11" width="14" height="10" rx="2" />
					<path d="M8 11V8a4 4 0 118 0v3" />
				</svg>
			</span>
			Locked
		</span>
	);
}

function MilestoneButton({ status, isNextAvailable }: { status: MilestoneStatus; isNextAvailable: boolean }) {
	if (status === "completed") return <Button variant="outline">Review</Button>;
	if (status === "in-progress") return <Button>Continue</Button>;
	if (isNextAvailable) return <Button variant="outline">Start</Button>;

	return (
		<Button variant="outline" disabled>
			Locked
		</Button>
	);
}

function timelineDotClass(status: MilestoneStatus) {
	if (status === "completed") return "bg-emerald-500";
	if (status === "in-progress") return "bg-blue-500";
	return "bg-slate-300";
}

export default async function PathPage({ params }: { params: Promise<{ track: string }> }) {
	const { track } = await params;
	const safeTrack = trackMeta[track] ? track : "backend-development";
	const milestones = milestonesByTrack[safeTrack];
	const meta = trackMeta[safeTrack];

	const completedCount = milestones.filter((milestone) => milestone.status === "completed").length;
	const progressPercent = Math.floor((completedCount / milestones.length) * 100);
	const totalEstimatedHours = milestones.reduce((acc, milestone) => acc + milestone.estimatedHours, 0);
	const nextAvailableMilestoneId = milestones.find((m) => m.status === "locked")?.id;

	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<SidebarWithMode mode="tracks" currentTrack={safeTrack} />

				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<header className="space-y-4">
						<div className="space-y-2">
							<h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{meta.name}</h1>
							<p className="max-w-3xl text-sm text-slate-600 sm:text-base">{meta.description}</p>
						</div>
						<div className="flex flex-wrap items-center gap-3 text-sm">
							<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-900">
								{meta.difficulty}
							</span>
							<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
								{totalEstimatedHours} total hours
							</span>
						</div>
					</header>

					<Card>
						<CardHeader className="space-y-3">
							<div className="flex items-center justify-between gap-3 text-sm text-slate-600">
								<p>
									{completedCount} of {milestones.length} milestones complete — {progressPercent}%
								</p>
								<span>{progressPercent}%</span>
							</div>
							<Progress value={progressPercent} />
						</CardHeader>
					</Card>

					<section className="relative pl-8 sm:pl-10">
						<div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px bg-slate-200 sm:left-4" />
						<div className="space-y-4 sm:space-y-5">
							{milestones.map((milestone) => {
								const isLocked = milestone.status === "locked";
								const isNextAvailable = isLocked && milestone.id === nextAvailableMilestoneId;
								const content = (
									<div className="relative">
										<span
											className={`absolute -left-[2.06rem] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold text-white sm:-left-[2.56rem] ${timelineDotClass(milestone.status)}`}
										>
											{milestone.id}
										</span>
										<Card className={isLocked && !isNextAvailable ? "opacity-60" : "opacity-100"}>
											<CardHeader className="space-y-3">
												<div className="flex flex-wrap items-start justify-between gap-3">
													<div>
														<CardDescription>Milestone {milestone.id}</CardDescription>
														<CardTitle className="mt-1 text-xl">{milestone.title}</CardTitle>
													</div>
													<StatusIndicator status={milestone.status} />
												</div>
											</CardHeader>
											<CardContent className="space-y-4">
												<p className="text-sm leading-relaxed text-slate-600">{milestone.description}</p>
												<div className="flex flex-wrap items-center gap-2 text-sm">
													<span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
														{milestone.estimatedHours} hrs
													</span>
													<span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
														{milestone.resources} resources
													</span>
												</div>
												<div className="flex justify-end">
													<MilestoneButton status={milestone.status} isNextAvailable={isNextAvailable} />
												</div>
											</CardContent>
										</Card>
									</div>
								);

								if (isLocked && !isNextAvailable) return <div key={milestone.id}>{content}</div>;

								return (
									<Link key={milestone.id} href={`/milestone/${milestone.id}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">
										{content}
									</Link>
								);
							})}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
