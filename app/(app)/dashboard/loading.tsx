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
					<div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
						<Skeleton className="h-9 w-72" />
						<Skeleton className="h-5 w-52" />
					</div>

					<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
						{Array.from({ length: 4 }).map((_, i) => (
							<Card key={i}>
								<CardContent className="space-y-2 p-5">
									<Skeleton className="h-8 w-16" />
									<Skeleton className="h-4 w-28" />
								</CardContent>
							</Card>
						))}
					</div>

					<Card>
						<CardHeader className="space-y-4">
							<div className="flex items-center justify-between">
								<Skeleton className="h-6 w-44" />
								<Skeleton className="h-5 w-32" />
							</div>
							<Skeleton className="h-2 w-full" />
							<Skeleton className="h-6 w-72" />
							<Skeleton className="h-4 w-full" />
						</CardHeader>
						<CardContent>
							<Skeleton className="h-11 w-44" />
						</CardContent>
					</Card>

					<div className="grid gap-6 lg:grid-cols-3">
						<div className="space-y-3 lg:col-span-2">
							<Skeleton className="h-7 w-56" />
							{Array.from({ length: 3 }).map((_, i) => (
								<Card key={i}>
									<CardContent className="space-y-3 p-5">
										<Skeleton className="h-5 w-2/3" />
										<Skeleton className="h-4 w-28" />
										<Skeleton className="h-10 w-24" />
									</CardContent>
								</Card>
							))}
						</div>
						<div className="space-y-4">
							<Card>
								<CardHeader>
									<Skeleton className="h-6 w-48" />
								</CardHeader>
								<CardContent className="space-y-3">
									{Array.from({ length: 3 }).map((_, i) => (
										<Skeleton key={i} className="h-20 w-full" />
									))}
								</CardContent>
							</Card>
							<Card>
								<CardHeader>
									<Skeleton className="h-6 w-36" />
								</CardHeader>
								<CardContent className="space-y-3">
									{Array.from({ length: 3 }).map((_, i) => (
										<Skeleton key={i} className="h-16 w-full" />
									))}
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
