"use client";

import { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Tab = "Profile" | "Learning Preferences" | "Progress" | "Account";

const tabs: Tab[] = ["Profile", "Learning Preferences", "Progress", "Account"];

const profile = {
	name: "Alex Johnson",
	email: "alex@clerk.dev",
	memberSince: "Jan 2026",
	track: "Backend Development",
	milestonesCompleted: 3,
	opportunitiesApplied: 5,
	streak: 7,
	initials: "AJ",
};

const completedMilestones = [
	{ title: "Foundations of APIs and HTTP", completedOn: "Mar 03, 2026", resourcesViewed: 4 },
	{ title: "Node.js Runtime and Express Setup", completedOn: "Mar 12, 2026", resourcesViewed: 5 },
	{ title: "Database Modeling with PostgreSQL", completedOn: "Mar 25, 2026", resourcesViewed: 4 },
];

const activityBars = [
	{ label: "W1", value: 4 },
	{ label: "W2", value: 7 },
	{ label: "W3", value: 5 },
	{ label: "W4", value: 9 },
	{ label: "W5", value: 6 },
	{ label: "W6", value: 8 },
];

function getTabFromQuery(tab: string | null): Tab {
	if (tab === "settings") return "Learning Preferences";
	if (tab === "profile") return "Profile";
	if (tab === "progress") return "Progress";
	if (tab === "account") return "Account";
	return "Profile";
}

function SettingsContent() {
	const searchParams = useSearchParams();
	const [activeTab, setActiveTab] = useState<Tab>(() =>
		getTabFromQuery(searchParams.get("tab")),
	);

	const [name, setName] = useState(profile.name);
	const [university, setUniversity] = useState("University of California, Berkeley");
	const [graduationYear, setGraduationYear] = useState("2027");

	const [track, setTrack] = useState("Backend Development");
	const [skillLevel, setSkillLevel] = useState("Intermediate");
	const [hoursCommitment, setHoursCommitment] = useState("7-10 hrs/week");
	const [emailNotifications, setEmailNotifications] = useState(true);

	const [showDeletedMessage, setShowDeletedMessage] = useState(false);

	const maxBarValue = useMemo(() => Math.max(...activityBars.map((bar) => bar.value)), []);

	const handleDeleteAccount = () => {
		const confirmed = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
		if (!confirmed) return;
		setShowDeletedMessage(true);
		window.setTimeout(() => setShowDeletedMessage(false), 2200);
	};

	return (
		<main className="min-h-screen bg-slate-50">
			<Navbar />
			<div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
				<Sidebar />

				<div className="min-w-0 flex-1">
					<div className="grid gap-6 lg:grid-cols-3">
						<section className="space-y-4 lg:col-span-1">
							<Card>
								<CardHeader className="items-center text-center">
									<div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-600 text-2xl font-semibold text-white">
										{profile.initials}
									</div>
									<CardTitle className="text-slate-900">{profile.name}</CardTitle>
									<CardDescription>{profile.email}</CardDescription>
								</CardHeader>
								<CardContent className="space-y-4">
									<div className="space-y-2 text-sm text-slate-600">
										<p>
											Member since: <span className="font-medium text-slate-800">{profile.memberSince}</span>
										</p>
										<div>
											<span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
												{profile.track}
											</span>
										</div>
									</div>

									<div className="grid grid-cols-3 gap-2 text-center">
										<div className="rounded-lg bg-slate-100 p-2">
											<p className="text-lg font-semibold text-slate-900">{profile.milestonesCompleted}</p>
											<p className="text-xs text-slate-600">Milestones</p>
										</div>
										<div className="rounded-lg bg-slate-100 p-2">
											<p className="text-lg font-semibold text-slate-900">{profile.opportunitiesApplied}</p>
											<p className="text-xs text-slate-600">Applied</p>
										</div>
										<div className="rounded-lg bg-slate-100 p-2">
											<p className="text-lg font-semibold text-slate-900">{profile.streak}🔥</p>
											<p className="text-xs text-slate-600">Streak</p>
										</div>
									</div>

									<Button variant="outline" className="w-full">
										Edit Profile
									</Button>
								</CardContent>
							</Card>
						</section>

						<section className="space-y-4 lg:col-span-2">
							<Card>
								<CardHeader className="pb-2">
									<CardTitle className="text-2xl">Settings</CardTitle>
								</CardHeader>
								<CardContent className="space-y-6">
									<div className="flex flex-wrap gap-2">
										{tabs.map((tab) => (
											<button
												key={tab}
												type="button"
												onClick={() => setActiveTab(tab)}
												className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${activeTab === tab
														? "bg-slate-900 text-white"
														: "bg-slate-100 text-slate-700 hover:bg-slate-200"
													}`}
											>
												{tab}
											</button>
										))}
									</div>

									{activeTab === "Profile" ? (
										<div className="space-y-4">
											<div className="grid gap-4 sm:grid-cols-2">
												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Name</span>
													<input
														type="text"
														value={name}
														onChange={(event) => setName(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													/>
												</label>
												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Email</span>
													<input
														type="email"
														value={profile.email}
														readOnly
														className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600"
													/>
												</label>
												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">University</span>
													<input
														type="text"
														value={university}
														onChange={(event) => setUniversity(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													/>
												</label>
												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Graduation year</span>
													<select
														value={graduationYear}
														onChange={(event) => setGraduationYear(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													>
														<option>2026</option>
														<option>2027</option>
														<option>2028</option>
														<option>2029</option>
													</select>
												</label>
											</div>
											<Button>Save Changes</Button>
										</div>
									) : null}

									{activeTab === "Learning Preferences" ? (
										<div className="space-y-4">
											<div className="grid gap-4 sm:grid-cols-2">
												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Current track</span>
													<select
														value={track}
														onChange={(event) => setTrack(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													>
														<option>Backend Development</option>
														<option>Frontend Development</option>
														<option>DSA & Interviews</option>
														<option>Machine Learning</option>
													</select>
												</label>

												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Skill level</span>
													<select
														value={skillLevel}
														onChange={(event) => setSkillLevel(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													>
														<option>Beginner</option>
														<option>Intermediate</option>
														<option>Advanced</option>
													</select>
												</label>

												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Weekly hours commitment</span>
													<select
														value={hoursCommitment}
														onChange={(event) => setHoursCommitment(event.target.value)}
														className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none ring-slate-900/20 focus:ring-2"
													>
														<option>1-3 hrs/week</option>
														<option>4-6 hrs/week</option>
														<option>7-10 hrs/week</option>
														<option>10+ hrs/week</option>
													</select>
												</label>

												<label className="space-y-1 text-sm">
													<span className="font-medium text-slate-700">Email notifications</span>
													<button
														type="button"
														onClick={() => setEmailNotifications((prev) => !prev)}
														className={`flex h-10 w-full items-center justify-between rounded-lg border px-3 ${emailNotifications ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700"
															}`}
													>
														<span>{emailNotifications ? "Enabled" : "Disabled"}</span>
														<span className={`h-5 w-5 rounded-full ${emailNotifications ? "bg-white/90" : "bg-slate-300"}`} />
													</button>
												</label>
											</div>
											<Button>Save Preferences</Button>
										</div>
									) : null}

									{activeTab === "Progress" ? (
										<div className="space-y-5">
											<div className="space-y-3">
												{completedMilestones.map((milestone) => (
													<div key={milestone.title} className="rounded-lg border border-slate-200 p-4">
														<p className="font-medium text-slate-900">{milestone.title}</p>
														<p className="mt-1 text-sm text-slate-600">
															Completed on {milestone.completedOn} • {milestone.resourcesViewed} resources viewed
														</p>
													</div>
												))}
											</div>

											<div className="space-y-2">
												<p className="text-sm font-medium text-slate-700">Activity Timeline</p>
												<div className="flex items-end gap-2 rounded-lg border border-slate-200 p-4">
													{activityBars.map((bar) => (
														<div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
															<div
																className="w-full rounded-sm bg-slate-900"
																style={{ height: `${Math.max(20, (bar.value / maxBarValue) * 100)}px` }}
															/>
															<span className="text-xs text-slate-500">{bar.label}</span>
														</div>
													))}
												</div>
											</div>
										</div>
									) : null}

									{activeTab === "Account" ? (
										<div className="space-y-4">
											<div className="rounded-lg border border-slate-200 p-4">
												<p className="font-medium text-slate-900">Password</p>
												<Button
													variant="ghost"
													onClick={() => console.log("Open Clerk change password modal")}
													className="mt-2 px-0"
												>
													Change password
												</Button>
											</div>

											<div className="rounded-lg border border-slate-200 p-4">
												<p className="font-medium text-slate-900">Connected accounts</p>
												<p className="mt-1 text-sm text-slate-600">Google connected</p>
											</div>

											<div className="rounded-lg border border-red-200 bg-red-50 p-4">
												<p className="font-medium text-red-700">Danger zone</p>
												<p className="mt-1 text-sm text-red-600">Delete your account and all associated data.</p>
												<button
													type="button"
													onClick={handleDeleteAccount}
													className="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-red-600 px-5 text-sm font-medium text-white transition-colors hover:bg-red-700"
												>
													Delete Account
												</button>
											</div>
										</div>
									) : null}
								</CardContent>
							</Card>
						</section>
					</div>
				</div>
			</div>

			{showDeletedMessage ? (
				<div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
					Account deletion requested
				</div>
			) : null}
		</main>
	);
}

export default function SettingsPage() {
	return (
		<Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading settings...</div>}>
			<SettingsContent />
		</Suspense>
	);
}
