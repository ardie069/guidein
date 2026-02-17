import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutValues from "@/components/about/AboutValues";
import TeamGrid from "@/components/about/TeamGrid";
import Impact from "@/components/about/Impact";
import ContactSection from "@/components/about/ContactSection";
import Timeline from "@/components/about/Timeline";
import PressList from "@/components/about/PressList";

export const metadata: Metadata = {
  title: "About GUIDEin",
  description:
    "GUIDEin adalah platform digital yang menata layanan pendakian agar lebih aman, transparan, dan profesional.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      <AboutHero />
      <AboutIntro />
      <AboutValues />
      <Timeline />
      <TeamGrid />
      <PressList />
      <Impact />
      <ContactSection />
    </main>
  );
}
