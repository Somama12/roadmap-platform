import Link from "next/link";
import { Button } from "@/components/ui/button";

const steps = [
	{
		number: "01",
		title: "Set your goal",
		description: "Tell us your track and experience level.",
	},
	{
		number: "02",
		title: "Follow your path",
		description:
			"Get a structured sequence of milestones and curated free resources.",
	},
	{
		number: "03",
		title: "Unlock opportunities",
		description:
			"As you progress, internships and hackathons matched to your skills unlock automatically.",
	},
];

const tracks = [
	{
		name: "Backend Development",
		description: "APIs, databases, auth, deployment.",
		href: "/path/backend-development",
	},
	{
		name: "Frontend Development",
		description: "UI systems, state, performance.",
		href: "/path/frontend-development",
	},
	{
		name: "DSA & Interviews",
		description: "Problem solving and interview prep.",
		href: "/path/dsa-and-interviews",
	},
	{
		name: "Machine Learning",
		description: "Data, models, and practical ML projects.",
		href: "/path/machine-learning",
	},
];

export default function Home() {
	return (
		<main className="min-h-screen bg-zinc-950 text-zinc-100">
			<header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur">
				<div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-6 sm:px-6">
					<Link href="/dashboard" className="text-xl font-bold tracking-tight text-white">
						Roadmap
					</Link>
					<div className="flex items-center gap-2">
						<Link href="/sign-in">
							<Button variant="ghost" className="text-zinc-300 hover:bg-zinc-800 hover:text-white">
								Sign In
							</Button>
						</Link>
						<Link href="/sign-up">
							<Button className="bg-indigo-600 text-white hover:bg-indigo-500">
								Get Started
							</Button>
						</Link>
					</div>
				</div>
			</header>

			<section className="flex min-h-[calc(100vh-88px)] items-center px-4 py-12 sm:px-6">
				<div className="mx-auto w-full max-w-5xl text-center">
					<span className="inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
						For CS Undergrads
					</span>
					<h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">
						Your CS Career, Step by Step
					</h1>
					<p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
						Stop drowning in resources. Get a personalized roadmap that takes
						you from learning to building to landing real opportunities.
					</p>
					<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
						<Link href="/sign-up">
							<Button className="w-full rounded-md bg-indigo-600 text-white hover:bg-indigo-500 sm:w-auto">
								Get Started Free
							</Button>
						</Link>
						<Link href="/path/backend-development">
							<Button variant="outline" className="w-full rounded-md border-zinc-700 bg-transparent text-zinc-200 hover:bg-zinc-800 sm:w-auto">
								See the Roadmap
							</Button>
						</Link>
					</div>
					<div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
						<div className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-3">
							<p className="text-xl font-semibold text-white">2,000+</p>
							<p className="text-xs text-zinc-400">Students guided</p>
						</div>
						<div className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-3">
							<p className="text-xl font-semibold text-white">4 Tracks</p>
							<p className="text-xs text-zinc-400">Career-focused paths</p>
						</div>
						<div className="rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-3">
							<p className="text-xl font-semibold text-white">Weekly</p>
							<p className="text-xs text-zinc-400">Milestone-based progress</p>
						</div>
					</div>
				</div>
			</section>

			<section className="border-y border-zinc-800/80 bg-zinc-900/30 px-4 py-16 sm:px-6">
				<div className="mx-auto w-full max-w-5xl">
					<h2 className="text-2xl font-semibold text-white">How it works</h2>
					<div className="mt-8 grid gap-8 md:grid-cols-3">
						{steps.map((step) => (
							<div key={step.number} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5">
								<p className="text-3xl font-semibold text-zinc-600">{step.number}</p>
								<h3 className="text-lg font-semibold text-white">{step.title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-zinc-300">{step.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="px-4 pb-16 sm:px-6">
				<div className="mx-auto w-full max-w-5xl">
					<h2 className="text-2xl font-semibold text-white">Pick your track</h2>
					<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						{tracks.map((track) => (
							<Link
								key={track.name}
								href={track.href}
								className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-500/80 hover:bg-zinc-900"
							>
								<p className="text-base font-semibold text-white">{track.name}</p>
								<p className="mt-2 text-sm text-zinc-300">{track.description}</p>
								<p className="mt-4 text-sm font-medium text-indigo-300">Explore →</p>
							</Link>
						))}
					</div>
				</div>
			</section>

			<section className="px-4 pb-16 sm:px-6">
				<div className="mx-auto w-full max-w-5xl rounded-xl border border-zinc-800 bg-zinc-900 px-6 py-10 text-center">
					<h3 className="text-2xl font-semibold text-white">Ready to start your roadmap?</h3>
					<div className="mt-6">
						<Link href="/sign-up">
							<Button className="bg-indigo-600 text-white hover:bg-indigo-500">
								Get Started Free →
							</Button>
						</Link>
					</div>
				</div>
			</section>

			<footer className="border-t border-zinc-800 px-4 py-6 sm:px-6">
				<div className="mx-auto w-full max-w-5xl">
					<div className="flex items-center justify-between text-sm">
						<p className="font-semibold text-white">Roadmap</p>
						<div className="flex items-center gap-5">
							<Link href="/sign-in" className="text-zinc-400 hover:text-zinc-200">
								Sign In
							</Link>
							<Link href="#" className="text-zinc-400 hover:text-zinc-200">
								GitHub
							</Link>
						</div>
					</div>
					<p className="mt-4 text-xs text-zinc-500">© 2025 Roadmap. All rights reserved.</p>
				</div>
			</footer>
		</main>
	);
}