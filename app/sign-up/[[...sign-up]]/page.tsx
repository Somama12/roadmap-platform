import { SignUp } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/auth-shell";

const signUpFeatures = [
	{ icon: "🎯", text: "Get a roadmap tailored to your goals" },
	{ icon: "📚", text: "Access curated free resources" },
	{ icon: "🚀", text: "Unlock internships and hackathons as you progress" },
];

export default function SignUpPage() {
	if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
		return (
			<AuthShell
				tagline="Start your CS career journey today"
				heading="Create your account"
				features={signUpFeatures}
				footerText="Already have an account?"
				footerLinkLabel="Sign in"
				footerLinkHref="/sign-in"
			>
				<div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
					Set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY to enable Clerk sign-up.
				</div>
			</AuthShell>
		);
	}

	return (
		<AuthShell
			tagline="Start your CS career journey today"
			heading="Create your account"
			features={signUpFeatures}
			footerText="Already have an account?"
			footerLinkLabel="Sign in"
			footerLinkHref="/sign-in"
		>
			<SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
		</AuthShell>
	);
}
