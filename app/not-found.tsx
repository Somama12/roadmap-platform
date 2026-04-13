import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
			<div className="w-full max-w-2xl text-center">
				<div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white">
					<svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
						<circle cx="12" cy="12" r="9" />
						<path d="M12 7v5l3 3" />
					</svg>
				</div>
				<p className="bg-linear-to-r from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-8xl font-extrabold tracking-tight text-transparent sm:text-9xl">
					404
				</p>
				<h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
					Looks like you took a wrong turn
				</h1>
				<p className="mt-2 text-slate-600">This page doesn&apos;t exist on your roadmap</p>
				<div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<Link href="/dashboard">
						<Button>Go to Dashboard</Button>
					</Link>
					<Link href="/">
						<Button variant="ghost">Back to Home</Button>
					</Link>
				</div>
			</div>
		</main>
	);
}
