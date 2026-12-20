import React from 'react';
import { Award, Trophy, GraduationCap, Code } from 'lucide-react';

const typeConfig = {
  Grant: {
    icon: Award,
  },
  Winner: {
    icon: Trophy,
  },
  Scholar: {
    icon: GraduationCap,
  },
  Developer: {
    icon: Code,
  },
  Finalist: {
    icon: Trophy,
  },
};

export const honors = [
  {
    type: "Finalist",
    title: "Outstanding Undergraduate Researcher Award 2026-27",
    organization: "Computing Research Association (CRA)",
    link: "https://cra.org/about/awards/outstanding-undergraduate-researcher-award/"
  },
  {
    type: "Grant",
    title: "Research Grant, $5,000 in API credits",
    organization: "Pangram Labs",
    link: "https://www.pangram.com/"
  },
  {
    type: "Grant",
    title: "Eagle SPUR Research Grant",
    organization: "USM Drapeau Center for Undergraduate Research",
    link: "https://www.usm.edu/undergraduate-research/eagle-scholars-program-undergraduate-research-eagle-spur.php"
  },
  {
    type: "Winner",
    title: "Pitch Competition",
    organization: "MPI (Mississippi Polymer Institute)",
    link: "https://www.thepolymerinstitute.com/"
  },
  {
    type: "Winner",
    title: "Hackathon",
    organization: "hack@davidson",
    link: "https://hack-davidson-2025.devpost.com/project-gallery"
  },
  {
    type: "Winner",
    title: "Hackathon",
    organization: "hatchery@usm",
    link: "https://www.usm.edu/news/2024/release/hatchathon.php"
  },
  {
    type: "Scholar",
    title: "Honors Scholar",
    organization: "USM",
    link: "https://www.usm.edu/"
  },
  {
    type: "Developer",
    title: "Verified Discord Developer",
    organization: "Discord",
    link: "https://discord.com/developers"
  }
];

// Peer review, shown under Honors on the full site and as its own section on /simple.
export const reviewing = [
  {
    role: "Reviewer",
    venues: "ICLR 2027 (including emergency reviews), AAAI-27, ACM Transactions on Intelligent Systems and Technology",
  },
  {
    role: "Secondary reviewer (student)",
    venues: "ACL Rolling Review, May and October 2026",
  },
];

export default function Honors() {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-6 text-ink-dark">Honors &amp; Awards</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {honors.map((honor, index) => {
          const config = typeConfig[honor.type] || typeConfig.Developer;
          const Icon = config.icon;
          return (
            <a
              key={index}
              href={honor.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 p-4 bg-paper-surface border border-border-paper hover:bg-ink-dark hover:border-ink-dark transition-colors duration-200"
            >
              <div className="mt-0.5 shrink-0 text-ink-muted group-hover:text-paper-light/50">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <span className="inline-block text-xs uppercase tracking-widest text-ink-muted group-hover:text-paper-light/40 mb-1">
                  {honor.type}
                </span>
                <p className="text-sm font-semibold text-ink-dark group-hover:text-paper-light leading-snug">{honor.title}</p>
                <p className="text-xs text-ink-muted group-hover:text-paper-light/40 mt-0.5 truncate">{honor.organization}</p>
              </div>
            </a>
          );
        })}
      </div>
      <h2 className="text-2xl font-bold mt-12 mb-6 text-ink-dark">Reviewing</h2>
      <ul className="space-y-2 text-sm text-ink-dark">
        {reviewing.map((r) => (
          <li key={r.role}>
            <span className="font-medium">{r.role}:</span>
            <span className="text-ink-muted"> {r.venues}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}