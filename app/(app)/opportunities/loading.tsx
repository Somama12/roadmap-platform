import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<Sidebar />
				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<div className="space-y-2">
						<Skeleton className="h-9 w-56" />
						<Skeleton className="h-5 w-96" />
					</div>
					<div className="space-y-3">
						<div className="flex flex-wrap gap-2">
							{Array.from({ length: 4 }).map((_, i) => (
								<Skeleton key={i} className="h-9 w-40 rounded-full" />
							))}
						</div>
						<Skeleton className="h-10 w-full" />
					</div>

					<div className="space-y-4">
						<Skeleton className="h-7 w-28" />
						<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
							{Array.from({ length: 6 }).map((_, i) => (
								<Card key={i}>
									<CardHeader className="space-y-3 pb-3">
										<Skeleton className="h-6 w-full" />
										<Skeleton className="h-6 w-3/4" />
									</CardHeader>
									<CardContent className="space-y-3">
										<Skeleton className="h-4 w-full" />
										<Skeleton className="h-4 w-2/3" />
										<Skeleton className="h-10 w-full" />
									</CardContent>
								</Card>
							))}
						</div>
					</div>

					<div className="space-y-4">
						<Skeleton className="h-7 w-80" />
						<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
							{Array.from({ length: 4 }).map((_, i) => (
								<Skeleton key={i} className="h-64 w-full" />
							))}
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
