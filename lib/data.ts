import {
  BarChart3,
  Boxes,
  Brain,
  Code2,
  Cpu,
  Dumbbell,
  GraduationCap,
  Link,
  Mail,
  MessageCircle,
  Plane,
  Puzzle,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type EducationItem = {
  qualification: string;
  institution: string;
  percentage: number;
  icon: LucideIcon;
};

export type ExperienceItem = {
  company: string;
  companyLabel: string;
  role: string;
  duration: string;
  icon: LucideIcon;
  accent: string;
  bullets: string[];
};

export type SkillItem = {
  label: string;
  icon: LucideIcon;
};

export type HobbyItem = {
  title: string;
  tagline: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Contact", href: "#contact" },
];

export const education: EducationItem[] = [
  {
    qualification: "SSC (10th Std)",
    institution: "Model English High School, Kalyan, Maharashtra",
    percentage: 91.6,
    icon: GraduationCap,
  },
  {
    qualification: "HSC (12th Std)",
    institution: "Smt. Chandibai Himatmal Mansukhani Junior College",
    percentage: 86.46,
    icon: GraduationCap,
  },
  {
    qualification: "B.E. in AI and Data Science",
    institution: "Graduation",
    percentage: 83.9,
    icon: GraduationCap,
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "HUDL",
    companyLabel: "Sports Technology Company",
    role: "Sports Analyst",
    duration: "Feb 2026 - May 2026",
    icon: Trophy,
    accent: "from-violet-pop to-magenta-pop",
    bullets: [
      "Analyzed game footage of USA's basketball games",
      "Prepared detailed performance reports on gameplay",
      "Submitted reports to coaches to support player improvement strategies",
    ],
  },
  {
    company: "Amazon",
    companyLabel: "Operations and Supply Chain",
    role: "Team Lead, Operations (Supply Chain)",
    duration: "Aug 2024 - Apr 2025",
    icon: Boxes,
    accent: "from-electric to-cyan-pop",
    bullets: [
      "Led a team of 30+ associates while ensuring warehouse performance metrics were consistently met",
      "Reduced in-facility and in-transit losses through process improvements",
      "Managed and resolved customer return shipment issues",
    ],
  },
];

export const skills: SkillItem[] = [
  { label: "Leading Teams", icon: Users },
  { label: "Data Analytics", icon: BarChart3 },
  { label: "Data Science", icon: Brain },
  { label: "Machine Learning", icon: Cpu },
  { label: "Root Cause Analysis", icon: Search },
  { label: "Mitigating Problems", icon: ShieldCheck },
  { label: "Problem Solving", icon: Puzzle },
  { label: "Communication", icon: MessageCircle },
];

export const hobbies: HobbyItem[] = [
  {
    title: "Gym",
    tagline: "Built on steady reps, sharper focus, and everyday discipline.",
    icon: Dumbbell,
  },
  {
    title: "Anime",
    tagline: "Big worlds, bold stories, and creative sparks that stick.",
    icon: Sparkles,
  },
  {
    title: "Travelling",
    tagline: "Chasing new streets, new food, and fresh perspective.",
    icon: Plane,
  },
];

export const socials = [
  // Replace these placeholders with Vemburaj's real social URLs.
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vemburaj-konar-18834a201/", icon: Link },
  { label: "GitHub", href: "https://github.com/Vemburaj321", icon: Code2 },
  { label: "Email", href: "mailto:hello@example.com", icon: Mail },
];
