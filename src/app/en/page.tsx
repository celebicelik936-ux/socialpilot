
import type { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  title: "Free Social Media Tools & Analytics | SocialPilot",
  description:
    "Free social media tools to calculate Instagram engagement, analyze social media performance and improve your online presence.",
  alternates: {
    canonical: "https://howtofixpro.com/en",
    languages: {
      tr: "https://howtofixpro.com/",
      en: "https://howtofixpro.com/en",
      "x-default": "https://howtofixpro.com/",
    },
  },
};

export default function EnglishPage() {
  return <Home />;
}
