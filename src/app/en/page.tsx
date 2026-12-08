
import type { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  title: "Free Social Media Tools & Analytics | SocialPilot",
  description:
    "Free social media tools to calculate Instagram engagement, analyze social media performance and improve your online presence.",
  alternates: {
    canonical: "https://howtofixpro.com/en",
  },
};

export default function EnglishPage() {
  return <Home />;
}
