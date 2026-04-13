import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import TechGlobe from "../components/TechGlobe";
import ExperienceSection from "../components/ExperienceSection";
import CareerStory from "../components/CareerStory";
import MetricsDashboard from "../components/MetricsDashboard";
import CodeReview from "../components/CodeReview";
import HighlightsSection from "../components/HighlightsSection";
import EducationSection from "../components/EducationSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import HackerTerminal from "../components/HackerTerminal";
import AskNihalChat from "../components/AskNihalChat";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Nihal Reddy | Full Stack Java Developer" },
      { name: "description", content: "Portfolio of Nihal Reddy — Full Stack Java Developer with 7+ years building scalable applications in Finance & Healthcare." },
      { property: "og:title", content: "Nihal Reddy | Full Stack Java Developer" },
      { property: "og:description", content: "7+ years architecting high-performance Java applications with Spring Boot, React, Angular, and AWS." },
    ],
  }),
});

function Index() {
  const [hackerMode, setHackerMode] = useState(false);

  return (
    <>
      {hackerMode && <HackerTerminal onClose={() => setHackerMode(false)} />}
      <div className="min-h-screen bg-background text-foreground">
        <Navbar onHackerMode={() => setHackerMode(true)} />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <TechGlobe />
        <ExperienceSection />
        <CareerStory />
        <MetricsDashboard />
        <CodeReview />
        <HighlightsSection />
        <EducationSection />
        <ContactSection />
        <Footer />
        <AskNihalChat />
      </div>
    </>
  );
}