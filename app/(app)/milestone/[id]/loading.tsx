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
					<Skeleton className="h-5 w-80" />
					<div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
						<section className="space-y-6 lg:col-span-2">
							<div className="space-y-3">
								<Skeleton className="h-9 w-72" />
								<Skeleton className="h-4 w-full" />
								<Skeleton className="h-4 w-5/6" />
								<div className="flex gap-2">
									<Skeleton className="h-7 w-32" />
									<Skeleton className="h-7 w-24" />
								</div>
							</div>

							<div className="space-y-3">
								<Skeleton className="h-7 w-36" />
								{Array.from({ length: 5 }).map((_, i) => (
									<Card key={i}>
										<CardContent className="space-y-3 p-5">
											<Skeleton className="h-6 w-20" />
											<Skeleton className="h-5 w-3/4" />
											<Skeleton className="h-4 w-28" />
											<Skeleton className="h-4 w-40" />
											<div className="flex gap-3">
												<Skeleton className="h-10 w-20" />
												<Skeleton className="h-5 w-28" />
											</div>
										</CardContent>
									</Card>
								))}
							</div>

							<Skeleton className="h-4 w-56" />
							<Skeleton className="h-2 w-full" />
							<Skeleton className="h-11 w-52" />
						</section>

						<aside className="space-y-4">
							{Array.from({ length: 4 }).map((_, i) => (
								<Card key={i}>
									<CardHeader>
										<Skeleton className="h-6 w-40" />
									</CardHeader>
									<CardContent className="space-y-3">
										<Skeleton className="h-24 w-full" />
										<Skeleton className="h-4 w-3/4" />
										<Skeleton className="h-4 w-1/2" />
									</CardContent>
								</Card>
							))}
						</aside>
					</div>
				</div>
			</div>
		</main>
	);
}
