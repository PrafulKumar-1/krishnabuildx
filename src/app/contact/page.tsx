import type { Metadata } from "next";
import { ContactExperience } from "@/components/contact/contact-experience";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Start a future-ready residential, commercial, or infrastructure project with Krishna BuildX.",
};

export default function ContactPage() {
  return <ContactExperience />;
}
