export const asset = (f) => `/assets/${f}`;

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "People", to: "/people" },
  { label: "Team", to: "/team" },
  { label: "Press", to: "/press" },
  { label: "Our Works", to: "/our-works" },
  { label: "Contact Us", to: "/contact" },
  { label: "Start a Project", to: "/start-a-project" },
];

export const CONTACT = {
  phone: "[Phone number]",
  phoneTel: "",
  whatsapp: "",
  email: "[Email address]",
  trichy: "[Trichy office address]",
  chennai: "[Chennai office address]",
  hours: "[Office hours]",
};

export const CALL_HREF = CONTACT.phoneTel ? `tel:${CONTACT.phoneTel}` : "/contact";

export const QUOTE_LINES = [
  "“ A good project should",
  "always respond to the",
  "client’s needs, work within",
  "their budget, and offer",
  "lasting value”",
];

export const ABOUT_PARAS = [
  "Architect P G Sivakumaar & associates is a very vibrant and dynamic architectural practice. We have a strong reputation in the field of architecture for the past 40 years, and our main purpose is to deliver high-quality, life-enhancing design that is genuinely sustainable.",
  "As Tamil Nadu's leading architects, we design with energy and commitment that changes lives for the better by creating good places and spaces for the users. These spaces will have a positive impact on the people who use them.",
  "We work for a wide range of clients, including commercial companies, educational bodies, healthcare, community groups, private entities, and individuals. We are very much approachable, responsive, and professional in our service, irrespective of the nature or scale of the project.",
  "Over the past 40 years, we have designed over 1000 buildings, and we work throughout Tamil Nadu and other states like Andhra Pradesh, Karnataka, from our main office in Tiruchirappalli and branch offices at Chennai, for a broad range of clients, on architectural projects ranging in scale from 1.5 million to +200 million.",
  "The majority of our work has been residential, healthcare, commercial and education institutions projects.",
];

export const SERVICES = [
  {
    n: "01",
    t: "Architecture",
    d: "Residences, hospitals, hotels, commercial buildings and educational institutions, from concept to construction.",
  },
  {
    n: "02",
    t: "Interior Design",
    d: "Interiors designed together with the architecture, through Studio Twelve 34.",
  },
  {
    n: "03",
    t: "Town Planning",
    d: "Master planning and layouts grounded in the founder's training in town planning.",
  },
  {
    n: "04",
    t: "Sustainable Design",
    d: "Greenviron, our sustainable design division: cost-effective, climate-responsive buildings.",
  },
];

export const STATS = [
  { v: "40", s: "years of practice" },
  { v: "1000+", s: "buildings designed" },
  { v: "1984", s: "established" },
];

export const TESTIMONIALS = [
  { q: "[Client testimonial to be provided by the firm]", a: "[Client name]", r: "[Project, City]" },
  { q: "[Client testimonial to be provided by the firm]", a: "[Client name]", r: "[Project, City]" },
  { q: "[Client testimonial to be provided by the firm]", a: "[Client name]", r: "[Project, City]" },
];

export const WORKS = [
  { img: "work-akshayam.jpg", t: "Mr. Madhavan, Residential Apartment", c: "Trichy", k: "Residential" },
  { img: "work-saikarthick.jpg", t: "Hotel Akshayam", c: "Kumbakonam", k: "Hospitality" },
  { img: "work-thambura.jpg", t: "Hotel Sai Karthick", c: "Trichy", k: "Hospitality" },
  { img: "work-sringeri.jpg", t: "Hotel Thambura", c: "Trichy", k: "Hospitality" },
  {
    img: "work-inbanesan.jpg",
    t: "Sringeri Sharada Equitas Cancer Specialty Hospital",
    c: "Chennai",
    k: "Healthcare",
  },
  { img: "work-madhavan.jpg", t: "Dr Inbanesan Residence", c: "Thiruvannamalai", k: "Residential" },
];

export const PRESS = [
  {
    y: "2015",
    t: "Architectural Footprints Vol. 01",
    d: "A project by the practice published in the volume initiated by the Indian Institute of Architects, Tamil Nadu Chapter.",
  },
  {
    y: "2015",
    t: "AA Project Exhibition & London Design Week",
    d: "Ar. P.S. Ganesh's dissertation on affordable housing design exhibited in London.",
  },
  {
    y: "[Year]",
    t: "[Further press feature]",
    d: "[Publication details to be provided by the firm]",
  },
];

/* Trichy studio portraits, from the practice's own black-and-white set.
   Number 12 is missing from the archive. Ar. P.G. Sivakumar (01) is on /people. */
export const TEAM = [
  { img: "02-ar-manickaraj.jpg", n: "Ar. Manickaraj", r: "Architect", o: "Trichy" },
  { img: "03-salome.jpg", n: "Salome", r: "Studio team", o: "Trichy" },
  { img: "04-er-hemant-kumar.jpg", n: "Er. Hemant Kumar", r: "Engineer", o: "Trichy" },
  { img: "05-er-sivabalaji.jpg", n: "Er. Sivabalaji", r: "Engineer", o: "Trichy" },
  { img: "06-ar-mohamed-ameen.jpg", n: "Ar. Mohamed Ameen", r: "Architect", o: "Trichy" },
  { img: "07-ar-mohamed-anas.jpg", n: "Ar. Mohamed Anas", r: "Architect", o: "Trichy" },
  { img: "08-ar-janani.jpg", n: "Ar. Janani", r: "Architect", o: "Trichy" },
  { img: "09-saranya-admin.jpg", n: "Saranya", r: "Administration", o: "Trichy" },
  { img: "10-ar-rufus.jpg", n: "Ar. Rufus", r: "Architect", o: "Trichy" },
  { img: "11-er-nihal.jpg", n: "Er. Nihal", r: "Engineer", o: "Trichy" },
  { img: "13-ar-sivalingam.jpg", n: "Ar. Sivalingam", r: "Architect", o: "Trichy" },
  { img: "14-ar-maaran.jpg", n: "Ar. Maaran", r: "Architect", o: "Trichy" },
  { img: "15-er-jerry-william-peter.jpg", n: "Er. Jerry William Peter", r: "Engineer", o: "Trichy" },
  { img: "16-poonusamy-accountant.jpg", n: "Poonusamy", r: "Accounts", o: "Trichy" },
  { img: "17-er-thirumurugan.jpg", n: "Er. Thirumurugan", r: "Engineer", o: "Trichy" },
  { img: "18-er-raju-kannan.jpg", n: "Er. Raju Kannan", r: "Engineer", o: "Trichy" },
  { img: "19-er-ravikumar.jpg", n: "Er. Ravikumar", r: "Engineer", o: "Trichy" },
  { img: "20-er-arunkumar.jpg", n: "Er. Arunkumar", r: "Engineer", o: "Trichy" },
  { img: "21-er-hari-rithik.jpg", n: "Er. Hari Rithik", r: "Engineer", o: "Trichy" },
  { img: "22-raja-office-assistant.jpg", n: "Raja", r: "Office assistant", o: "Trichy" },
  { img: "23-maari-office-assistant.jpg", n: "Maari", r: "Office assistant", o: "Trichy" },
];

export const PROJECT_TYPES = [
  "Residential",
  "Healthcare",
  "Commercial",
  "Hospitality",
  "Education",
  "Interior Design",
  "Other",
];

export const PROCESS_STEPS = [
  "Share your brief",
  "We call you back",
  "Site visit & concept",
  "Design to completion",
];

export const EASE = [0.22, 1, 0.36, 1];

export const API =
  import.meta.env.VITE_API_BASE ||
  "https://pgs-architecture--3jq4fgw9.preview.emergentagent.com/api";
