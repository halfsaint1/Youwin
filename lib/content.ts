export type Service = {
  slug: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "university-course-selection",
    title: "University & Course Selection",
    description:
      "We match you to the right university and course based on your academic background, career goals, and budget.",
  },
  {
    slug: "application-support",
    title: "Application Support",
    description:
      "We prepare and review your documents, personal statement, and all requirements to give your application the best chance.",
  },
  {
    slug: "student-visa-assistance",
    title: "Student Visa Assistance",
    description:
      "We handle your visa process end to end, from document preparation to submission, so your application is approval-ready.",
  },
  {
    slug: "scholarship-guidance",
    title: "Scholarship Guidance",
    description:
      "We research available scholarships for you and guide you through the application process to help secure your funding.",
  },
  {
    slug: "career-guidance",
    title: "Career Guidance",
    description:
      "We advise you on the best destination based on your career path, lifestyle preferences, and long-term goals.",
  },
  {
    slug: "pre-post-arrival-support",
    title: "Pre & Post-Arrival Support",
    description:
      "We help you find accommodation, plan your travel, and settle in smoothly once you arrive at your destination.",
  },
];

export const roadmap = [
  {
    step: "First Step",
    title: "Free Consultation",
    description:
      "You tell us your ambitions and we identify the courses, universities, and destinations that suit you best.",
  },
  {
    step: "Second Step",
    title: "Apply for Admission",
    description:
      "You share your details and we prepare, polish, and submit a strong application on your behalf.",
  },
  {
    step: "Third Step",
    title: "Prepare Your Visa Application",
    description:
      "After your admission is confirmed, we will help you with your visa application and, where needed, your CAS.",
  },
  {
    step: "Fourth Step",
    title: "Start Your New Life Abroad",
    description: "We help you plan travel and accommodation before you arrive.",
  },
];

export const stats = [
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    description: "Guiding students toward their study abroad goals.",
  },
  {
    value: 750,
    suffix: "+",
    label: "Visas Successfully Approved",
    description:
      "We help students get into the right university and make their move abroad a reality.",
  },
  {
    value: 10,
    suffix: "+",
    label: "Countries Covered",
    description:
      "We support student visa applications across top study destinations worldwide.",
  },
  {
    value: 99,
    suffix: "%",
    label: "Client Satisfaction Rate",
    description:
      "Trusted by students for transparent, reliable, and efficient support",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  tags: string[];
  country: string;
};

export const homeTestimonials: Testimonial[] = [
  {
    name: "Ngozi Chukwu",
    role: "Master's student, Leeds",
    country: "United Kingdom",
    tags: ["Admission", "Visa", "Documentation", "Housing Support"],
    quote:
      "My sister used YouWin the year before me and recommended them. They helped with my university application, followed up whenever a document was pending, and helped sort out my accommodation before I travelled. I'm in Leeds doing my Master's now, and they still respond whenever I have a question.",
  },
  {
    name: "Dayo Ogundare",
    role: "B.Sc. graduate",
    country: "United Kingdom",
    tags: ["Admission", "Visa", "Documentation", "Housing Support"],
    quote:
      "I wanted to study in the UK, but I wasn't sure which universities would accept my HND. Instead of handing me a long list, they explained which courses fitted my background and budget. My visa came through in about four weeks.",
  },
  {
    name: "Serah Idode",
    role: "Undergraduate, Manchester",
    country: "United Kingdom",
    tags: ["Guidance", "Visa", "Flight Tickets", "Post Arrival"],
    quote:
      "It was my first time applying abroad, so I was very cautious. YouWin guided me through each step on WhatsApp and also told me about a partial scholarship I qualified for. I moved to Manchester three months ago and I'm settling in well.",
  },
  {
    name: "Samuel",
    role: "First time applicant",
    country: "United Kingdom",
    tags: ["University", "Visa", "Relocation", "Housing Support"],
    quote:
      "Reading things online only left me more confused. YouWin went through my results carefully and gave me a realistic shortlist of UK universities. My visa was approved on the first try, and my family was thrilled.",
  },
];

export const caseStudies: Testimonial[] = [
  {
    name: "Linda Idode",
    role: "Master's in Business, University of Birmingham",
    country: "United Kingdom",
    tags: ["University Selection", "Visa", "Document Processing"],
    quote:
      "I came to YouWin straight after NYSC and was worried about the UK visa process. They took me through my personal statement, CAS, and bank statements one step at a time. Three weeks after my biometrics, my visa came out, and I'm now studying Business Management in Birmingham.",
  },
  {
    name: "Daniel Ogundare",
    role: "Nursing, Melbourne",
    country: "Australia",
    tags: ["Application Review", "Reapplication Support", "Visa"],
    quote:
      "After two refusals applying on my own, I almost gave up on studying in Australia. A friend referred me to YouWin. They reviewed my previous applications, pointed out the gaps in my personal statement and course choice, and helped me reapply. The third application was approved, and I'm now studying Nursing in Melbourne.",
  },
  {
    name: "Femi Olabode",
    role: "Study Permit, Canada",
    country: "Canada",
    tags: ["Personal Statement Review", "Visa Guidance"],
    quote:
      "They were straight with me about my Canada application. My grades were fine, but my proof of funds letter needed more detail, and they showed me how to put it together properly. My study permit was approved in under a month, and I'm in Toronto getting ready for the September intake.",
  },
  {
    name: "Blessing Johnson",
    role: "Parent, Trinity College Dublin",
    country: "Ireland",
    tags: ["Admissions Support", "Scholarship", "Housing Assistance"],
    quote:
      "When my daughter decided on Trinity College Dublin, I was careful about who we worked with. YouWin called regularly with updates on her admission, scholarship offer, and accommodation. As a parent, knowing what was happening at every stage meant a lot. She has settled in well in Dublin.",
  },
];

/** Stories rotated in the homepage testimonial carousel. */
export const carouselTestimonials: Testimonial[] = [
  ...caseStudies,
  ...homeTestimonials.filter((t) =>
    ["Ngozi Chukwu", "Dayo Ogundare"].includes(t.name),
  ),
];

export const faqs = [
  {
    question: "What services does YouWin Educational Consulting offer?",
    answer:
      "We help students who want to study abroad with everything from choosing a university to applying, handling admissions, and guiding them through the visa process. Our aim is to make the whole experience as easy and stress-free as possible.",
  },
  {
    question: "Which countries can I study in through YouWin?",
    answer:
      "We partner with accredited universities in the UK, USA, Canada, and Europe. This means you can choose from many well-known study destinations around the world.",
  },
  {
    question: "How do I get started with YouWin?",
    answer:
      "It’s easy to get started. Just book a consultation with us, and we’ll walk you through your options, help you pick the right course and university, and explain what to do next.",
  },
  {
    question: "Do I need to pay for a consultation?",
    answer:
      "Your first consultation is free. We’ll learn about your goals and offer advice on your study abroad options.",
  },
  {
    question: "Can YouWin help with visa applications?",
    answer:
      "Yes, we provide expert help with your visa application to ensure it’s accurate, complete, and submitted on time. This gives you the best chance of getting approved.",
  },
  {
    question: "What makes YouWin different from other consultancies?",
    answer:
      "We put students first by giving honest advice, personal support, and clear updates at every step. We do more than just process applications; we guide and support you every step of the way.",
  },
  {
    question: "How long does the application process take?",
    answer:
      "How long it takes depends on the country, university, and course you choose. We work quickly to make sure your application and visa process go as smoothly as possible.",
  },
];

export const coreValues = [
  {
    title: "Passion",
    description:
      "We care about where you end up. Every application and visa file we touch matters to us, because your outcome is the measure of our work.",
  },
  {
    title: "Community",
    description:
      "You join more than a client list. Our students become part of a network of people who share advice, encouragement, and real experience.",
  },
  {
    title: "Commitment",
    description:
      "We stay with you after the application goes in. From your first question to your first day abroad, we keep showing up.",
  },
  {
    title: "Growth",
    description:
      "We keep learning, refining our process, and expanding university partnerships so you get better options and stronger support.",
  },
  {
    title: "Honesty",
    description:
      "No sugarcoating and no false promises. We tell you where you stand and what it will take to get where you want to go.",
  },
  {
    title: "Team Work",
    description:
      "Your success needs more than one person. Our teams in the UK and Nigeria work together so nothing important gets missed.",
  },
];
