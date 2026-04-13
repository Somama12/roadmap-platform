import { SignIn } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/auth-shell";

const signInFeatures = [
	{ icon: "✓", text: "Personalized learning paths" },
	{ icon: "✓", text: "Curated free resources only" },
	{ icon: "✓", text: "Real opportunities matched to your progress" },
];

export default function SignInPage() {
	if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
		return (
			<AuthShell
				tagline="Your CS career, step by step"
				heading="Welcome back"
				features={signInFeatures}
				footerText="Don't have an account?"
				footerLinkLabel="Sign up"
				footerLinkHref="/sign-up"
			>
				<div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
					Set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY to enable Clerk sign-in.
				</div>
			</AuthShell>
		);
	}

	return (
		<AuthShell
			tagline="Your CS career, step by step"
			heading="Welcome back"
			features={signInFeatures}
			footerText="Don't have an account?"
			footerLinkLabel="Sign up"
			footerLinkHref="/sign-up"
		>
			<SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
		</AuthShell>
	);
}
