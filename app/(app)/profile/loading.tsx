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
				<div className="min-w-0 flex-1">
					<div className="grid gap-6 lg:grid-cols-3">
						<section className="lg:col-span-1">
							<Card>
								<CardHeader className="items-center">
									<Skeleton className="h-24 w-24 rounded-full" />
									<Skeleton className="h-7 w-44" />
									<Skeleton className="h-4 w-52" />
								</CardHeader>
								<CardContent className="space-y-4">
									<Skeleton className="h-5 w-48" />
									<div className="grid grid-cols-3 gap-2">
										<Skeleton className="h-16 w-full" />
										<Skeleton className="h-16 w-full" />
										<Skeleton className="h-16 w-full" />
									</div>
									<Skeleton className="h-11 w-full" />
								</CardContent>
							</Card>
						</section>

						<section className="lg:col-span-2">
							<Card>
								<CardHeader>
									<Skeleton className="h-8 w-36" />
								</CardHeader>
								<CardContent className="space-y-5">
									<div className="flex flex-wrap gap-2">
										{Array.from({ length: 4 }).map((_, i) => (
											<Skeleton key={i} className="h-9 w-40 rounded-full" />
										))}
									</div>
									<div className="grid gap-4 sm:grid-cols-2">
										{Array.from({ length: 6 }).map((_, i) => (
											<Skeleton key={i} className="h-12 w-full" />
										))}
									</div>
									<Skeleton className="h-11 w-44" />
								</CardContent>
							</Card>
						</section>
					</div>
				</div>
			</div>
		</main>
	);
}
