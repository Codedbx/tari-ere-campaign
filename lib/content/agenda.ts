/* The six agenda pillars (docs/03 strategy, docs/05 copy). One line each on the homepage;
   full pillar pages come with the Agenda build. */

export type PillarIconName =
  | "flood"
  | "livelihoods"
  | "women"
  | "education"
  | "health"
  | "accountability";

export interface Pillar {
  id: string;
  icon: PillarIconName;
  title: string;
  line: string;
}

export const pillars: Pillar[] = [
  {
    id: "flood",
    icon: "flood",
    title: "Flood-Ready Communities",
    line: "Shoreline protection and a real flood plan, funded in the budget — not promised in December and forgotten by March.",
  },
  {
    id: "livelihoods",
    icon: "livelihoods",
    title: "Fishing & Farming Livelihoods",
    line: "Inputs, cooperatives and markets for the people who feed Bayelsa.",
  },
  {
    id: "women",
    icon: "women",
    title: "Women's Enterprise & Protection",
    line: "Credit for market women. Laws that protect. A seat that listens.",
  },
  {
    id: "education",
    icon: "education",
    title: "Education That Reaches the Creeks",
    line: "Teachers who arrive. Classrooms that stand. Scholarships that find our children.",
  },
  {
    id: "health",
    icon: "health",
    title: "Healthcare You Can Reach by Water",
    line: "Working health centres and ambulance boats for riverine communities.",
  },
  {
    id: "accountability",
    icon: "accountability",
    title: "A Constituency Office That Answers",
    line: "Quarterly town halls in every ward. Published reports. Your requests, on the record.",
  },
];
