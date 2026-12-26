import type { Metadata } from "next";

import { HomePage } from "@/features/home";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "CollegeAll — Find the Right University & Choose the Right Course",
  titleAbsolute: true,
  description:
    "Discover recognised universities across India, compare verified UG, PG, and online programmes, and get free admission counselling with CollegeAll.",
  path: "/",
  image: "/images/home/hero-section-img.webp",
  imageAlt: "Students planning university admissions with CollegeAll",
});

export default function Page() {
  return <HomePage />;
}
