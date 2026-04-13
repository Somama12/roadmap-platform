import Link from "next/link";

type Feature = {
	icon: string;
	text: string;
};

type AuthShellProps = {
	tagline: string;
	heading: string;
	features: Feature[];
	children: React.ReactNode;
	footerText: string;
	footerLinkLabel: string;
	footerLinkHref: string;
};

export function AuthShell({
	tagline,
	heading,
	features,
	children,
	footerText,
	footerLinkLabel,
	footerLinkHref,
}: AuthShellProps) {
	return (
		<main className="min-h-screen bg-slate-50">
			<div className="mx-auto grid min-h-screen w-full max-w-6xl lg:grid-cols-2">
				<section className="hidden p-10 text-slate-900 lg:flex lg:flex-col lg:justify-between">
					<div className="space-y-8 mt-12">
						<Link href="/" className="flex items-center gap-2 w-max">
							<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
								<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
									<path d="M4 12h7V4H4zM13 20h7v-8h-7zM13 10h7V4h-7zM4 20h7v-6H4z" />
								</svg>
							</span>
							<p className="text-xl font-bold tracking-tight">Roadmap.</p>
						</Link>

						<div className="space-y-6">
							<h1 className="text-4xl font-bold tracking-tight">{tagline}</h1>
							<ul className="space-y-4 text-base text-slate-600">
								{features.map((feature) => (
									<li key={feature.text} className="flex items-start gap-3">
										<span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 text-xs">{feature.icon}</span>
										<span>{feature.text}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
					<p className="text-sm text-slate-500">Build your path, one milestone at a time.</p>
				</section>

				<section className="flex items-center justify-center px-4 py-10 sm:px-6">
					<div className="w-full max-w-md space-y-6 rounded-2xl bg-white p-6 shadow-xl sm:p-8 border border-slate-200">
						<div className="space-y-2 text-center">
							<p className="text-2xl font-semibold tracking-tight text-slate-900">{heading}</p>
							<p className="text-sm text-slate-500">Please enter your details to continue.</p>
						</div>
						<div className="flex justify-center">{children}</div>
						<p className="text-center text-sm text-slate-600">
							{footerText}{" "}
							<Link href={footerLinkHref} className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
								{footerLinkLabel}
							</Link>
						</p>
					</div>
				</section>
			</div>
		</main>
	);
}
