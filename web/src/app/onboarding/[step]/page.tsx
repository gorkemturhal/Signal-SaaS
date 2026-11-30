import { notFound } from "next/navigation";
import { Onboarding } from "@/components/onboarding";

const STEPS = ["sources", "requests"] as const;

export function generateStaticParams() {
  return STEPS.map((step) => ({ step }));
}

export default async function OnboardingStep({ params }: { params: Promise<{ step: string }> }) {
  const { step } = await params;
  if (!(STEPS as readonly string[]).includes(step)) notFound();
  return <Onboarding step={step as (typeof STEPS)[number]} />;
}
