export interface Category {
  id: string;
  name: string;
  icon: string;
  courseCount: number;
  accent: "accent" | "brand" | "violet";
}

export const categories: Category[] = [
  { id: "web-dev", name: "Web Development", icon: "Code2", courseCount: 342, accent: "accent" },
  { id: "data-science", name: "Data Science", icon: "BarChart3", courseCount: 214, accent: "brand" },
  { id: "design", name: "UI/UX Design", icon: "Palette", courseCount: 178, accent: "violet" },
  { id: "business", name: "Business", icon: "Briefcase", courseCount: 256, accent: "accent" },
  { id: "ai-ml", name: "AI & Machine Learning", icon: "BrainCircuit", courseCount: 129, accent: "brand" },
  { id: "marketing", name: "Digital Marketing", icon: "Megaphone", courseCount: 165, accent: "violet" },
  { id: "mobile-dev", name: "Mobile Development", icon: "Smartphone", courseCount: 98, accent: "accent" },
  { id: "cloud", name: "Cloud & DevOps", icon: "Cloud", courseCount: 112, accent: "brand" },
];
