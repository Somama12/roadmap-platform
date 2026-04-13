import { Navbar } from "@/components/layout/navbar";
import { SidebarWithMode } from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<SidebarWithMode mode="tracks" />
				<div className="min-w-0 flex-1 space-y-6 sm:space-y-8">
					<div className="space-y-3">
						<Skeleton className="h-9 w-72" />
						<Skeleton className="h-4 w-full max-w-3xl" />
						<div className="flex gap-2">
							<Skeleton className="h-7 w-32" />
							<Skeleton className="h-7 w-28" />
						</div>
					</div>

					<Card>
						<CardHeader className="space-y-3">
							<Skeleton className="h-4 w-80" />
							<Skeleton className="h-2 w-full" />
						</CardHeader>
					</Card>

					<section className="relative pl-8 sm:pl-10">
						<div className="absolute left-3 top-2 h-[calc(100%-16px)] w-px bg-slate-200 sm:left-4" />
						<div className="space-y-4 sm:space-y-5">
							{Array.from({ length: 6 }).map((_, i) => (
								<div key={i} className="relative">
									<span className="absolute -left-[2.06rem] top-7 h-5 w-5 rounded-full bg-slate-300 sm:-left-[2.56rem]" />
									<Card>
										<CardHeader className="space-y-3">
											<Skeleton className="h-5 w-48" />
											<Skeleton className="h-6 w-3/4" />
										</CardHeader>
										<CardContent className="space-y-3">
											<Skeleton className="h-4 w-full" />
											<div className="flex gap-2">
												<Skeleton className="h-6 w-20" />
												<Skeleton className="h-6 w-24" />
											</div>
											<div className="flex justify-end">
												<Skeleton className="h-10 w-24" />
											</div>
										</CardContent>
									</Card>
								</div>
							))}
						</div>
					</section>
				</div>
			</div>
		</main>
	);
}
