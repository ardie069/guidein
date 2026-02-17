import CTA from "@/components/landing/CTA";
import Hero from "@/components/landing/Hero";
import MVP from "@/components/landing/MVP";
import Problem from "@/components/landing/Problem";
import Solution from "@/components/landing/Solution";

export default function LandingPage() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Problem />
      <Solution />
      <MVP />
      <CTA />
    </main>
  );
}
