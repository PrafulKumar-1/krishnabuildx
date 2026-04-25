import type { Metadata } from "next";
import { ProjectsExperience } from "@/components/projects/projects-experience";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore flagship residential, commercial, and infrastructure work from Krishna BuildX.",
};

export default function ProjectsPage() {
  return <ProjectsExperience />;
}
