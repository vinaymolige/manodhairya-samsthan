import { formatCurrency } from "@/lib/utils";
import type { Campaign, Event, NavItem, SiteStat, Story, Testimonial } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Activity", href: "/activity" },
  { label: "Gallery", href: "/gallery" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Stories", href: "/stories" },
  { label: "Health", href: "/health" },
  { label: "Contact", href: "/contact" }
];

export const organizationInfo = {
  name: "Manodhairya Samsthan",
  registrationNo: "394/2022",
  tagline: "Home For Needy",
  foundedDate: "March 15, 2022",
  vision: "Empowering Visually Impaired Individuals",
  address: "Plot no 962, Survey number 80/55, kurmalguda, ward no: 10, Balapur, Rangareddy, Hyderabad",
  contacts: {
    founder: "Chandu Saayi - 6301973824, 7730820237",
    email: "Manodhairyasamsthan@gmail.com"
  },
  leadership: [
    { name: "Chandu Saayi", role: "Founder President" },
    { name: "Sirisha Rajaneni", role: "Vice President" },
    { name: "Dr. Pratyusha", role: "Health Secretary" },
    { name: "Srinivas Rajaneni", role: "Honorary Member" },
    { name: "Dr. Surender", role: "Honorary Member" },
    { name: "G. Jyothi", role: "Team Member" }
  ],
  certifications: [
    "Registration Certificate",
    "PAN Card",
    "Bank Account",
    "80G Certificate (for tax exemption benefits)",
    "12A Certificate (for tax exemption on income)",
    "CSR Approval Certificate"
  ]
};

export const stats: SiteStat[] = [
  { label: "Visually impaired students supported", value: 30, suffix: "+" },
  { label: "Government job placements targeted", value: 100, suffix: "" },
  { label: "Ongoing projects", value: 6, suffix: "" },
  { label: "Years of dedication", value: 2, suffix: "+" }
];

export const campaigns: Campaign[] = [
  {
    slug: "government-job-training",
    title: "Government Job Training & Placement",
    target: 2000000,
    raised: 0,
    impact: "Training 100 visually challenged students to crack central and state government jobs."
  },
  {
    slug: "hostel-facilities",
    title: "Hostel Facilities & Infrastructure",
    target: 1500000,
    raised: 0,
    impact: "Complete construction and provide essential fixtures for the new custom-built facility."
  },
  {
    slug: "education-support",
    title: "Education & Skill Development",
    target: 1000000,
    raised: 0,
    impact: "Comprehensive training programs to enhance skills and prepare for employment."
  }
];

export const achievements = [
  {
    name: "Mandati Nagireddy",
    achievement: "Central Government Job - Employment State Insurance Corporation Chennai, Tamil Nadu"
  },
  {
    name: "Mounika Poralla",
    achievement: "Indian Idol Singer & National Cricket Team Vice-Captain"
  },
  {
    name: "G. Srilatha",
    achievement: "Representing India in Blind Football - Central Government Job at Indian Oil Corporation Limited Hyderabad, Telangana"
  },
  {
    name: "Indla Omkar",
    achievement: "Central Government Job - Geological Survey of India Pune, Maharashtra"
  },
  {
    name: "Nomula Soumya",
    achievement: "State Government Job - Revenue Department Hanumakonda, Telangana"
  },
  {
    name: "Lingampally Prashanth",
    achievement: "PhD Scholar, Osmania University - Qualified UGC NET & JRF in Social Work"
  },
  {
    name: "Angothu Anjali",
    achievement: "Central Government Job - Geological Survey of India Hyderabad, Telangana"
  }
];

export const ongoingProjects = [
  {
    name: "Manodhairya Samsthan Services",
    description: "Free food, lodging, hospital services, and training for government job exam preparation"
  },
  {
    name: "Manodhairya Annadhaana Seva",
    description: "Providing free food services at government hospitals"
  },
  {
    name: "Manodhairya Organ Donations",
    description: "Promoting and facilitating organ donations"
  },
  {
    name: "Manodhairya Blood Donation & Supply",
    description: "Organizing blood donation drives and maintaining donors with different blood groups"
  },
  {
    name: "Manodhairya Abhyas",
    description: "Sponsoring education for 4 children from single-parent families"
  },
  {
    name: "Manodhairya Motivational & Inspirational Events",
    description: "Conducting events to inspire and motivate students in schools"
  },
  {
    name: "Manodhairya Rehabilitation Centre Visits",
    description: "Visiting rehabilitation centres to support and empower individuals in need"
  }
];

export const futureAims = [
  "Help 100 visually challenged students crack central and state government jobs",
  "Provide good hostel facilities and training programs to enhance skills",
  "Establishment of school and college for visually challenged students",
  "Encourage exploration of talents in co-curricular activities like singing, dancing, mimicry, and sports",
  "Foster a supportive environment for holistic development and confidence building"
];

export const events: Event[] = [
  {
    slug: "government-job-training-program",
    title: "Government Job Training Program",
    category: "Education",
    date: "2026-06-15",
    location: "Manodhairya Samsthan, Hyderabad",
    featured: true,
    description: "Comprehensive training to prepare visually impaired students for central government job exams."
  },
  {
    slug: "motivational-event",
    title: "Motivational & Inspirational Event",
    category: "Workshops",
    date: "2026-07-10",
    location: "School Campus",
    description: "Event to inspire and motivate students in schools with real success stories."
  },
  {
    slug: "health-awareness-camp",
    title: "Health Awareness Camp",
    category: "Healthcare",
    date: "2026-07-25",
    location: "Hostel Campus",
    description: "Health screening and awareness sessions for students and community."
  }
];

export const stories: Story[] = [
  {
    slug: "mandati-nagireddy-success",
    title: "Mandati Nagireddy - From Challenges to Government Job",
    summary: "Breaking barriers: How Mandati Nagireddy cracked the ESIC examination and joined the Employment State Insurance Corporation.",
    author: "Manodhairya Team",
    publishedAt: "2026-06-10"
  },
  {
    slug: "srilatha-cricket-champion",
    title: "G. Srilatha - Representing India in Blind Football",
    summary: "A remarkable journey from vision impairment to national representation in blind football and government employment.",
    author: "Program Office",
    publishedAt: "2026-05-28"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Mandati Nagireddy",
    role: "Government Job Holder - ESIC",
    quote: "Manodhairya Samsthan gave me the training and confidence to crack the government exam. They believed in me when I doubted myself."
  },
  {
    name: "G. Srilatha",
    role: "National Blind Football Player & Government Job Holder",
    quote: "This organization transformed my life. They provided not just training but genuine support and opportunities to showcase my talent."
  },
  {
    name: "Parent - Student",
    role: "Family Member",
    quote: "Our daughter received exceptional care, free accommodation, healthcare, and most importantly, hope for a better future."
  }
];

export const features = [
  "Free accommodation and hostel facilities",
  "Government job training and placement support",
  "Free food and nutrition services",
  "Healthcare support and hospital services",
  "Skills training and holistic development",
  "Community empowerment programs"
];

export const programHighlights = [
  {
    title: "Government Job Training",
    description: "Comprehensive training to help visually challenged students prepare for and crack central and state government jobs."
  },
  {
    title: "Accommodation & Care",
    description: "Safe hostel spaces with accessible facilities and structured daily support services."
  },
  {
    title: "Healthcare Support",
    description: "Medical services, health awareness camps, emergency care, and health monitoring for all residents."
  },
  {
    title: "Skill Development",
    description: "Career guidance, co-curricular activities, and talent development programs in sports, arts, and academics."
  }
];

export const volunteerCategories = [
  "Teaching & Tutoring",
  "Government job exam coaching",
  "Healthcare support",
  "Event coordination",
  "Mentorship & Guidance",
  "Facility maintenance"
];

export const donationTiers = [
  // Removed - donations disabled
];

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "WhatsApp", href: "https://wa.me/6301973824" },
  { label: "Email", href: "mailto:Manodhairyasamsthan@gmail.com" }
];

export const quickFacts = [
  "Accessibility-first approach for visually impaired",
  "Registered NGO - Certificate No. 394/2022",
  "Tax-exempt organization (80G & 12A certified)",
  "Government job training with proven placements",
  "24/7 hostel support and healthcare services"
];

export const donationStats = {
  totalRaised: "",
  monthlyRecurring: "",
  anonymousDonors: 0
};
