export interface Instructor {
  id: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  studentCount: number;
  bio: string;
  tags: string[];
}

export const instructors: Instructor[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior Full-Stack Engineer, ex-Google",
    avatar: "/images/instructors/instructor-11.jpg",
    rating: 4.9,
    studentCount: 84200,
    bio: "12+ years building large-scale web apps. Sarah teaches practical, production-grade React and Node.js.",
    tags: ["React", "Node.js", "TypeScript"],
  },
  {
    id: "2",
    name: "Marcus Bello",
    title: "Data Science Lead, Fintech",
    avatar: "/images/instructors/instructor-12.jpg",
    rating: 4.8,
    studentCount: 61500,
    bio: "Marcus has trained ML models powering fraud detection at scale, and loves breaking down complex math simply.",
    tags: ["Python", "Machine Learning", "SQL"],
  },
  {
    id: "3",
    name: "Elena Petrova",
    title: "Principal Product Designer",
    avatar: "/images/instructors/instructor-13.jpg",
    rating: 4.9,
    studentCount: 47300,
    bio: "Elena has led design systems at three unicorn startups and teaches UX with a focus on real client work.",
    tags: ["Figma", "UX Research", "Design Systems"],
  },
  {
    id: "4",
    name: "James Whitfield",
    title: "Growth Marketing Consultant",
    avatar: "/images/instructors/instructor-14.jpg",
    rating: 4.7,
    studentCount: 38900,
    bio: "James has run performance marketing for DTC brands scaling past $10M ARR, now teaching the playbook.",
    tags: ["SEO", "Paid Ads", "Analytics"],
  },
  {
    id: "5",
    name: "Aisha Rahman",
    title: "Cloud Solutions Architect, AWS Certified",
    avatar: "/images/instructors/instructor-15.jpg",
    rating: 4.8,
    studentCount: 52100,
    bio: "Aisha designs resilient cloud infrastructure and teaches DevOps from first principles to production.",
    tags: ["AWS", "Kubernetes", "CI/CD"],
  },
  {
    id: "6",
    name: "David Kim",
    title: "AI Research Engineer",
    avatar: "/images/instructors/instructor-16.jpg",
    rating: 4.9,
    studentCount: 71800,
    bio: "David builds applied AI systems and demystifies deep learning for engineers making the leap into ML.",
    tags: ["Deep Learning", "PyTorch", "LLMs"],
  },
];
