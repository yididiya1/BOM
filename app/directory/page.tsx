import type { Metadata } from "next";
import DirectoryClient from "./DirectoryClient";

export const metadata: Metadata = {
  title: "Business Directory — Black Owned Maine",
  description:
    "The Maine Business Directory: a growing statewide platform connecting entrepreneurs with customers, partners, and opportunities.",
};

export default function DirectoryPage() {
  return <DirectoryClient />;
}
