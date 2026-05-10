import type { Metadata } from "next";
import { seo } from "@/lib/content";

export const metadata: Metadata = {
  title: seo.home_title,
  description: seo.home_description,
};
