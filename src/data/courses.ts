import courseWebDev from "@/assets/course-web-dev.jpg";
import courseMarketing from "@/assets/course-marketing.jpg";
import courseDesign from "@/assets/course-design.jpg";
import courseData from "@/assets/course-data.jpg";
import courseFullstack from "@/assets/course-fullstack.jpg";
import coursePython from "@/assets/course-python.jpg";
import courseDsa from "@/assets/course-dsa.jpg";
import courseMl from "@/assets/course-ml.jpg";
import courseReactNode from "@/assets/course-react-node.jpg";
import courseCybersecurity from "@/assets/course-cybersecurity.jpg";
import courseCloud from "@/assets/course-cloud.jpg";
import courseMobile from "@/assets/course-mobile.jpg";
import coursePhotography from "@/assets/course-photography.jpg";

export interface Lecture {
  id: string;
  title: string;
  duration: string;
  isFree: boolean;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  hours: number;
  price: string;
  originalPrice?: string;
  image: string;
  description: string;
  lectures: Lecture[];
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  hasVideo: boolean;
  bestseller?: boolean;
  isNew?: boolean;
  lastUpdated: string;
}

export const categories = [
  "All",
  "Development",
  "Data Science",
  "Design",
  "Marketing",
  "Security",
  "Cloud & DevOps",
  "Photography",
];

export const courses: Course[] = [
{
id: "web-development",
title: "Web Development Bootcamp",
instructor: "Sarah Johnson",
rating: 4.8,
students: 12500,
hours: 40,
price: "₹4,199",
originalPrice: "₹8,399",
image: courseWebDev,
description:
"Master HTML, CSS, JavaScript, React, Node.js and more in this comprehensive bootcamp.",
category: "Development",
level: "All Levels",
hasVideo: true,
bestseller: true,
lastUpdated: "Feb 2026",
lectures: [
{ id: "1", title: "Introduction to HTML & CSS", duration: "45 min", isFree: true },
{ id: "2", title: "CSS Flexbox & Grid Layouts", duration: "55 min", isFree: true },
{ id: "3", title: "JavaScript Fundamentals", duration: "1h 10min", isFree: false },
{ id: "4", title: "DOM Manipulation", duration: "50 min", isFree: false },
{ id: "5", title: "Introduction to React", duration: "1h 20min", isFree: false },
{ id: "6", title: "React Hooks & State Management", duration: "1h 15min", isFree: false },
{ id: "7", title: "Node.js & Express", duration: "1h 30min", isFree: false },
{ id: "8", title: "REST APIs & Database Integration", duration: "1h 25min", isFree: false },
],
},

{
id: "fullstack-development",
title: "Full Stack Web Development",
instructor: "James Wilson",
rating: 4.9,
students: 15200,
hours: 55,
price: "₹5,799",
originalPrice: "₹10,799",
image: courseFullstack,
description:
"Become a complete full-stack developer using React, Node.js, and modern databases.",
category: "Development",
level: "Intermediate",
hasVideo: true,
bestseller: true,
lastUpdated: "Mar 2026",
lectures: [
{ id: "1", title: "Full Stack Overview & Setup", duration: "40 min", isFree: true },
{ id: "2", title: "Frontend with React & TypeScript", duration: "1h 15min", isFree: true },
{ id: "3", title: "Backend with Node.js & Express", duration: "1h 20min", isFree: false },
{ id: "4", title: "Database Design with PostgreSQL", duration: "1h 10min", isFree: false },
{ id: "5", title: "Authentication & Authorization", duration: "55 min", isFree: false },
{ id: "6", title: "REST API Best Practices", duration: "1h 00min", isFree: false },
{ id: "7", title: "Deployment & CI/CD", duration: "50 min", isFree: false },
],
},

{
id: "python-beginners",
title: "Python for Beginners",
instructor: "Lisa Park",
rating: 4.7,
students: 18900,
hours: 28,
price: "₹2,899",
originalPrice: "₹6,599",
image: coursePython,
description:
"Start your programming journey with Python and build practical projects.",
category: "Development",
level: "Beginner",
hasVideo: true,
lastUpdated: "Jan 2026",
lectures: [
{ id: "1", title: "Getting Started with Python", duration: "35 min", isFree: true },
{ id: "2", title: "Variables & Data Types", duration: "45 min", isFree: true },
{ id: "3", title: "Control Flow & Loops", duration: "50 min", isFree: false },
{ id: "4", title: "Functions & Modules", duration: "55 min", isFree: false },
{ id: "5", title: "Object-Oriented Programming", duration: "1h 10min", isFree: false },
{ id: "6", title: "File Handling & Error Management", duration: "45 min", isFree: false },
],
},

{
id: "data-structures-algorithms",
title: "Data Structures & Algorithms",
instructor: "David Kim",
rating: 4.8,
students: 11300,
hours: 45,
price: "₹4,599",
originalPrice: "₹9,199",
image: courseDsa,
description:
"Master essential data structures and algorithms for coding interviews.",
category: "Development",
level: "Intermediate",
hasVideo: true,
lastUpdated: "Dec 2025",
lectures: [
{ id: "1", title: "Arrays & Strings", duration: "50 min", isFree: true },
{ id: "2", title: "Linked Lists", duration: "55 min", isFree: true },
{ id: "3", title: "Stacks & Queues", duration: "45 min", isFree: false },
{ id: "4", title: "Trees & Binary Search Trees", duration: "1h 15min", isFree: false },
{ id: "5", title: "Graphs & Traversal", duration: "1h 20min", isFree: false },
{ id: "6", title: "Sorting & Searching Algorithms", duration: "1h 00min", isFree: false },
{ id: "7", title: "Dynamic Programming", duration: "1h 30min", isFree: false },
],
},

{
id: "digital-marketing",
title: "Digital Marketing Mastery",
instructor: "Mike Chen",
rating: 4.7,
students: 8300,
hours: 25,
price: "₹3,299",
originalPrice: "₹7,199",
image: courseMarketing,
description:
"Learn SEO, social media marketing, Google Ads, and analytics.",
category: "Marketing",
level: "All Levels",
hasVideo: true,
lastUpdated: "Feb 2026",
lectures: [
{ id: "1", title: "Marketing Fundamentals", duration: "40 min", isFree: true },
{ id: "2", title: "SEO Basics & Keyword Research", duration: "55 min", isFree: true },
{ id: "3", title: "Social Media Strategy", duration: "50 min", isFree: false },
{ id: "4", title: "Google Ads Campaigns", duration: "1h 05min", isFree: false },
{ id: "5", title: "Email Marketing Automation", duration: "45 min", isFree: false },
{ id: "6", title: "Analytics & Reporting", duration: "1h 00min", isFree: false },
],
},

{
id: "cybersecurity",
title: "Cybersecurity Fundamentals",
instructor: "Robert Hayes",
rating: 4.8,
students: 5400,
hours: 35,
price: "₹4,199",
originalPrice: "₹8,399",
image: courseCybersecurity,
description:
"Learn network security, ethical hacking, cryptography, and threat analysis.",
category: "Security",
level: "Beginner",
hasVideo: true,
isNew: true,
lastUpdated: "Mar 2026",
lectures: [
{ id: "1", title: "Introduction to Cybersecurity", duration: "45 min", isFree: true },
{ id: "2", title: "Network Security Basics", duration: "55 min", isFree: true },
{ id: "3", title: "Ethical Hacking & Penetration Testing", duration: "1h 10min", isFree: false },
{ id: "4", title: "Cryptography Fundamentals", duration: "50 min", isFree: false },
{ id: "5", title: "Threat Analysis & Incident Response", duration: "1h 00min", isFree: false },
{ id: "6", title: "Security Best Practices", duration: "45 min", isFree: false },
],
},

{
id: "cloud-devops",
title: "Cloud Computing & DevOps",
instructor: "Nina Patel",
rating: 4.7,
students: 6200,
hours: 40,
price: "₹5,399",
originalPrice: "₹10,799",
image: courseCloud,
description:
"Master AWS, Docker, Kubernetes, CI/CD pipelines and infrastructure automation.",
category: "Cloud & DevOps",
level: "Intermediate",
hasVideo: true,
isNew: true,
lastUpdated: "Mar 2026",
lectures: [
{ id: "1", title: "Cloud Computing Overview", duration: "40 min", isFree: true },
{ id: "2", title: "AWS Core Services", duration: "1h 10min", isFree: true },
{ id: "3", title: "Docker & Containerization", duration: "1h 15min", isFree: false },
{ id: "4", title: "Kubernetes Orchestration", duration: "1h 20min", isFree: false },
{ id: "5", title: "CI/CD Pipelines", duration: "55 min", isFree: false },
{ id: "6", title: "Infrastructure as Code", duration: "1h 00min", isFree: false },
],
},



{
id: "photography",
title: "Digital Photography & Editing",
instructor: "Maria Santos",
rating: 4.8,
students: 3900,
hours: 22,
price: "₹3,299",
originalPrice: "₹6,599",
image: coursePhotography,
description:
"Master camera settings, composition, lighting and professional photo editing.",
category: "Photography",
level: "Beginner",
hasVideo: true,
lastUpdated: "Feb 2026",
lectures: [
{ id: "1", title: "Camera Fundamentals", duration: "40 min", isFree: true },
{ id: "2", title: "Composition & Framing", duration: "45 min", isFree: true },
{ id: "3", title: "Lighting Techniques", duration: "50 min", isFree: false },
{ id: "4", title: "Lightroom Editing", duration: "1h 10min", isFree: false },
{ id: "5", title: "Photoshop Advanced Techniques", duration: "1h 15min", isFree: false },
{ id: "6", title: "Portfolio Building", duration: "35 min", isFree: false },
],
},
];