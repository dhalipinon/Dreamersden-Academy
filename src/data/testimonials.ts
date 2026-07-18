export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya Nair",
    role: "Landed a Frontend Engineer role at a Series B startup",
    avatar: "/images/testimonials/avatar-21.jpg",
    rating: 5,
    quote:
      "I went from zero React knowledge to shipping production code in 3 months. The bootcamp's project-based approach made all the difference.",
  },
  {
    id: "2",
    name: "Tomas Alvarez",
    role: "Transitioned from Sales to Data Analyst",
    avatar: "/images/testimonials/avatar-22.jpg",
    rating: 5,
    quote:
      "Marcus explains machine learning concepts in a way that actually clicks. I use what I learned here every single day at my new job.",
  },
  {
    id: "3",
    name: "Grace Okoye",
    role: "Freelance Product Designer",
    avatar: "/images/testimonials/avatar-23.jpg",
    rating: 5,
    quote:
      "The design masterclass rebuilt my entire portfolio and my confidence. I doubled my freelance rate within two months of finishing.",
  },
  {
    id: "4",
    name: "Ben Foster",
    role: "Founder, DTC skincare brand",
    avatar: "/images/testimonials/avatar-24.jpg",
    rating: 4,
    quote:
      "James's growth playbook is the most tactical marketing course I've taken. We 3x'd our paid ad ROAS applying week one alone.",
  },
  {
    id: "5",
    name: "Hannah Lee",
    role: "Promoted to Cloud Infrastructure Lead",
    avatar: "/images/testimonials/avatar-25.jpg",
    rating: 5,
    quote:
      "Aisha's AWS course is dense with real-world scenarios, not just theory. I passed my certification on the first try.",
  },
  {
    id: "6",
    name: "Omar Siddiqui",
    role: "ML Engineer at a healthtech startup",
    avatar: "/images/testimonials/avatar-26.jpg",
    rating: 5,
    quote:
      "David's LLM course bridged the gap between research papers and shippable code better than anything else I've tried.",
  },
];
