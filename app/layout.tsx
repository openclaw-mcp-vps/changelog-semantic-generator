import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangelogAI – Generate Changelogs from Git Commits Automatically",
  description: "Analyze commits and generate user-friendly release notes for your GitHub or GitLab repos. Save hours every release."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ee65a4af-fd89-4918-85d4-dd5ec60fac4c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
