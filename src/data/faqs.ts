export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    id: "1",
    question: "How long do I have access to a course after purchasing?",
    answer:
      "Lifetime access. Once you buy a course, it's yours forever — including all future updates to that course's content.",
  },
  {
    id: "2",
    question: "Do I get a certificate after completing a course?",
    answer:
      "Yes. Every course includes a certificate of completion you can add to your LinkedIn profile or resume, once you finish 100% of the material.",
  },
  {
    id: "3",
    question: "What if a course isn't right for me?",
    answer:
      "We offer a 30-day money-back guarantee on every course, no questions asked. If it's not a fit, you get a full refund.",
  },
  {
    id: "4",
    question: "Can I learn at my own pace?",
    answer:
      "Absolutely. All courses are fully self-paced with no deadlines — learn on your schedule, from any device, and pick up right where you left off.",
  },
  {
    id: "5",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit/debit cards, PayPal, and popular regional payment methods depending on your country.",
  },
  {
    id: "6",
    question: "Do you offer discounts for bundles or teams?",
    answer:
      "Yes — course bundles are automatically discounted at checkout, and we offer custom pricing for teams of 5 or more. Contact us for details.",
  },
];
