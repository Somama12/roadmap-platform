"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const onboardingSteps = [
	{
		id: "skillLevel",
		question: "What's your current experience level?",
		options: [
			"Complete Beginner",
			"Know Some Basics",
			"Built Projects Before",
			"Shipping Real Products",
		],
	},
	{
		id: "goal",
		question: "What's your main goal?",
		options: [
			"Land an Internship",
			"Get a Full-time Job",
			"Build Personal Projects",
			"Ace Technical Interviews",
		],
	},
	{
		id: "track",
		question: "Which track interests you most?",
		options: [
			"Backend Development",
			"Frontend Development",
			"DSA & Interviews",
			"Machine Learning",
		],
	},
	{
		id: "hoursPerWeek",
		question: "How many hours can you commit each week?",
		options: ["1–3 hrs/week", "4–6 hrs/week", "7–10 hrs/week", "10+ hrs/week"],
	},
] as const;

type StepId = (typeof onboardingSteps)[number]["id"];
type Answers = Partial<Record<StepId, string>>;

export default function OnboardingPage() {
	const [currentStep, setCurrentStep] = useState(0);
	const [answers, setAnswers] = useState<Answers>({});
	const [isComplete, setIsComplete] = useState(false);
	const [isTransitioning, setIsTransitioning] = useState(false);

	const step = onboardingSteps[currentStep];
	const selectedOption = answers[step.id];
	const answeredCount = useMemo(
		() => Object.keys(answers).length,
		[answers],
	);
	const progressPercent = Math.round(
		(answeredCount / onboardingSteps.length) * 100,
	);

	const handleSelectOption = (option: string) => {
		setAnswers((prev) => ({ ...prev, [step.id]: option }));
	};

	const changeStep = (targetStep: number) => {
		if (targetStep < 0 || targetStep > onboardingSteps.length - 1) return;

		setIsTransitioning(true);
		window.setTimeout(() => {
			setCurrentStep(targetStep);
			setIsTransitioning(false);
		}, 180);
	};

	const handleNext = () => {
		if (!selectedOption || isTransitioning) return;

		const isLastStep = currentStep === onboardingSteps.length - 1;

		if (isLastStep) {
			console.log("Onboarding answers:", answers);
			setIsComplete(true);
			return;
		}

		changeStep(currentStep + 1);
	};

	const handleBack = () => {
		if (currentStep === 0 || isTransitioning) return;
		changeStep(currentStep - 1);
	};

	const handleRestart = () => {
		setCurrentStep(0);
		setAnswers({});
		setIsComplete(false);
	};

	if (isComplete) {
		return (
			<main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-8">
				<div className="mx-auto w-full max-w-3xl">
					<header className="mb-8 flex items-center">
						<Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
							Roadmap
						</Link>
					</header>

					<Card className="mx-auto w-full max-w-xl">
					<CardHeader className="text-center">
						<CardTitle>You’re all set</CardTitle>
						<CardDescription>
							Your roadmap preferences were captured in the console.
						</CardDescription>
					</CardHeader>
					<CardContent className="flex justify-center">
						<Button variant="outline" onClick={handleRestart}>
							Start over
						</Button>
					</CardContent>
					</Card>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 sm:py-8">
			<div className="mx-auto w-full max-w-3xl">
				<header className="mb-8 flex items-center">
					<Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
						Roadmap
					</Link>
				</header>

				<Card className="mx-auto w-full max-w-2xl">
					<CardHeader className="space-y-6">
						<div className="space-y-2">
							<div className="flex items-center justify-between text-sm text-slate-600">
								<span>
									Step {currentStep + 1} of {onboardingSteps.length}
								</span>
								<span>{progressPercent}% complete</span>
							</div>
							<Progress value={progressPercent} />
						</div>

						<div
							key={step.id}
							className={`space-y-2 transition-all duration-200 ${
								isTransitioning
									? "translate-y-1 opacity-0"
									: "translate-y-0 opacity-100"
							}`}
						>
							<CardTitle>{step.question}</CardTitle>
							<CardDescription>Choose one option to continue.</CardDescription>
						</div>
					</CardHeader>

					<CardContent className="space-y-8">
						<div
							key={`options-${step.id}`}
							className={`space-y-3 transition-all duration-200 ${
								isTransitioning
									? "translate-y-1 opacity-0"
									: "translate-y-0 opacity-100"
							}`}
						>
							{step.options.map((option) => {
								const isSelected = selectedOption === option;

								return (
									<button
										key={option}
										type="button"
										onClick={() => handleSelectOption(option)}
										className={`w-full rounded-xl border p-4 text-left text-sm transition-all ${
											isSelected
												? "border-slate-900 bg-slate-900 text-white"
												: "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
										}`}
									>
										{option}
									</button>
								);
							})}
						</div>

						<div className="flex items-center justify-between gap-3">
							<div>
								{currentStep > 0 ? (
									<Button variant="outline" onClick={handleBack}>
										Back
									</Button>
								) : null}
							</div>

							<Button onClick={handleNext} disabled={!selectedOption || isTransitioning}>
								{currentStep === onboardingSteps.length - 1
									? "Build My Roadmap →"
									: "Next"}
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		</main>
	);
}
