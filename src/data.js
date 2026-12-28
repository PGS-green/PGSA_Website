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

/* From the practice's approved contact sheet (CONTACTS.pdf). */
export const OFFICES = [
  {
    id: "trichy",
    title: "Trichy Office",
    role: "Main office",
    address:
      "No. 23, “The West”, 3rd Floor, Pudukkottai Main Road, TVS Tollgate, Opp. Kallukuzhi Road (CUB ATM), Trichy 620 020, Tamil Nadu, India",
    phones: [
      { label: "(0431) 231 2668", tel: "+914312312668" },
      { label: "(0431) 231 3668", tel: "+914312313668" },
    ],
    map: "P.G. Sivakumaar & Associates, Pudukottai Main Road, Tiruchirappalli 620020",
  },
  {
    id: "chennai",
    title: "Chennai Office",
    role: "Branch office",
    address:
      "No. 2, T2, 3rd Floor, Sivaji’s Maniram Apartment, Gandhi Mandapam Road, Kotturpuram, Chennai 600 085, Tamil Nadu, India",
    phones: [{ label: "(044) 2447 4668", tel: "+914424474668" }],
    map: "Greenviron P. G. Sivakumaar & Associates, Gandhi Mandapam Road, Kotturpuram, Chennai 600085",
  },
];

export const EMAIL = "admin@pgsgreen.in";
export const MAIN_PHONE = OFFICES[0].phones[0];

export const FOUNDER = {
  name: "Ar. P. G. Sivakumar",
  quals: "B.Arch., M.T.P.",
  title: "Principal Architect & Founder",
};

export const QUOTE_LINES = [
  "“A good project should",
  "always respond to the",
  "client’s needs, work within",
  "their budget, and offer",
  "lasting value.”",
];

export const ABOUT_PARAS = [
  "P. G. Sivakumaar & Associates is a vibrant and dynamic architectural practice. We have built a strong reputation in architecture over the past 40 years, and our main purpose is to deliver high-quality, life-enhancing design that is genuinely sustainable.",
  "As leading architects in Tamil Nadu, we design with energy and commitment, creating good places and spaces that have a positive impact on the people who use them.",
  "We work for a wide range of clients, including commercial companies, educational bodies, healthcare providers, community groups, private entities and individuals. We are approachable, responsive and professional, whatever the nature or scale of the project.",
  "Over the past 40 years, we have designed more than 1,000 buildings. From our main office in Tiruchirappalli and our branch office in Chennai, we work throughout Tamil Nadu and in other states, including Andhra Pradesh and Karnataka, on projects ranging in scale from 1.5 million to over 200 million square feet.",
  "The majority of our work is in residential, healthcare, commercial and educational projects.",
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
  { v: "40+", s: "years of practice" },
  { v: "1,000+", s: "buildings designed" },
  { v: "1984", s: "established" },
];

/* Facts come from the text files the practice supplied with each project folder.
   Projects without a supplied file (Akshayam, Inbanesan) carry no invented details. */
export const WORKS = [
  {
    id: "madhavan-apartments",
    images: 7,
    t: "Madhavan Apartments",
    c: "Trichy",
    k: "Residential",
    d: "An apartment building in exposed wire-cut brick and Porotherm blocks, shaped by sustainable design.",
    facts: [
      ["Location", "Mudukkupatti, TVS Tollgate, Trichy"],
      ["Type", "Apartment building"],
      ["Floors", "Stilt + 2 floors"],
      ["Built-up area", "6,500 sq. ft."],
      ["Status", "Completed in 2018"],
    ],
  },
  {
    id: "hotel-akshayam",
    images: 5,
    render: true,
    t: "Hotel Akshayam",
    c: "Kumbakonam",
    k: "Hospitality",
    d: "A highway restaurant designed for Kumbakonam, from the street frontage to the dining interiors.",
    facts: [
      ["Location", "Kumbakonam"],
      ["Type", "Highway restaurant"],
    ],
  },
  {
    id: "hotel-sai-karthik",
    images: 4,
    render: true,
    t: "Hotel Sai Karthik",
    c: "Trichy",
    k: "Hospitality",
    d: "A motel and restaurant on the Trichy–Thanjavur highway, planned with provision for 40 guest rooms in a future phase.",
    facts: [
      ["Location", "Thiruverumbur, Trichy–Thanjavur Highway, Trichy"],
      ["Type", "Motel and restaurant"],
      ["Floors", "Ground + 1 floor"],
      ["Built-up area", "5,000 sq. ft."],
      ["Status", "Completed in 2025"],
    ],
  },
  {
    id: "hotel-thambura",
    images: 5,
    render: true,
    t: "Hotel Thambura",
    c: "Trichy",
    k: "Hospitality",
    d: "A motel and restaurant on the Trichy–Thanjavur bypass, with 84 + 88 seats, parking for 150 cars and a children’s recreation area.",
    facts: [
      ["Location", "Trichy–Thanjavur Bypass, Trichy"],
      ["Type", "Motel and restaurant"],
      ["Floors", "Ground + 1 floor"],
      ["Built-up area", "18,000 sq. ft."],
      ["Status", "Completed in 2024"],
    ],
  },
  {
    id: "sringeri-hospital",
    images: 6,
    render: true,
    t: "Sringeri Sharada Equitas Cancer Speciality Hospital",
    c: "Chennai",
    k: "Healthcare",
    d: "A 100-bed cancer speciality hospital with an integrated automated car parking system.",
    facts: [
      ["Location", "Gowrivakkam, Chennai"],
      ["Type", "Cancer speciality hospital"],
      ["Floors", "Basement + ground + 6 floors"],
      ["Built-up area", "45,000 sq. ft."],
      ["Status", "Completed in 2021"],
    ],
  },
  {
    id: "inbanesan-residence",
    images: 1,
    t: "Dr. Inbanesan Residence",
    c: "Thiruvannamalai",
    k: "Residential",
    d: "A private residence in Thiruvannamalai.",
    facts: [
      ["Location", "Thiruvannamalai"],
      ["Type", "Private residence"],
    ],
  },
  {
    id: "manivannan-hall",
    images: 2,
    render: true,
    t: "Manivannan Marriage Hall",
    c: "Pudukkottai",
    k: "Banquet Hall",
    d: "A single-storey banquet hall seating 500, with dining for 250, a separate VIP dining area and planned parking.",
    facts: [
      ["Location", "Pudukkottai"],
      ["Type", "Banquet hall"],
      ["Floors", "Ground floor only"],
      ["Built-up area", "30,000 sq. ft., including the open dais"],
      ["Status", "Completed in 2025"],
    ],
  },
];

/* Homepage image rows: [file in assets/home, width at 560px high, description].
   Files are grayscale, watermarked and kept at their original proportions. */
export const HOME_ROWS = [
  [
    ["madhavan-apartments-1.jpg", 840, "Madhavan Apartments, Trichy"],
    ["hotel-thambura-1.jpg", 1022, "Hotel Thambura, Trichy"],
    ["sringeri-hospital-3.jpg", 996, "Sringeri Sharada Equitas Cancer Speciality Hospital, Chennai"],
    ["hotel-sai-karthik-2.jpg", 793, "Hotel Sai Karthik, Trichy"],
    ["madhavan-apartments-3.jpg", 840, "Brickwork detail, Madhavan Apartments"],
    ["hotel-akshayam-4.jpg", 996, "Dining interior, Hotel Akshayam, Kumbakonam"],
  ],
  [
    ["hotel-sai-karthik-1.jpg", 793, "Entrance, Hotel Sai Karthik"],
    ["madhavan-apartments-2.jpg", 840, "Brick facade, Madhavan Apartments"],
    ["manivannan-hall-1.jpg", 793, "Manivannan Marriage Hall, Pudukkottai"],
    ["hotel-thambura-2.jpg", 1022, "Forecourt, Hotel Thambura"],
    ["sringeri-hospital-4.jpg", 396, "Courtyard, Sringeri Sharada Equitas hospital"],
    ["madhavan-apartments-6.jpg", 840, "Madhavan Apartments at night"],
  ],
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
    d: "Ar. P. S. Ganesh’s dissertation on affordable housing design exhibited in London.",
  },
];

/* The practice's own black-and-white portraits, one set per office.
   Trichy number 12 is missing from the archive; the founder (01) is on /people. */
export const TEAMS = [
  {
    office: "Chennai",
    members: [
      { img: "chennai/01-ar-dinesh.jpg", n: "Ar. Dinesh", r: "Architect" },
      { img: "chennai/02-keerthika.jpg", n: "Keerthika", r: "Studio Team" },
      { img: "chennai/03-ar-stephen-ezhil.jpg", n: "Ar. Stephen Ezhil", r: "Architect" },
      { img: "chennai/04-ar-margret-joyce.jpg", n: "Ar. Margret Joyce", r: "Architect" },
      { img: "chennai/05-er-krishna-kumar.jpg", n: "Er. Krishna Kumar", r: "Engineer" },
      { img: "chennai/06-er-venkatesh.jpg", n: "Er. Venkatesh", r: "Engineer" },
      { img: "chennai/07-er-suresh.jpg", n: "Er. Suresh", r: "Engineer" },
    ],
  },
  {
    office: "Trichy",
    members: [
      { img: "02-ar-manickaraj.jpg", n: "Ar. Manickaraj", r: "Architect" },
      { img: "03-salome.jpg", n: "Salome", r: "Studio Team" },
      { img: "04-er-hemant-kumar.jpg", n: "Er. Hemant Kumar", r: "Structural Engineer" },
      { img: "05-er-sivabalaji.jpg", n: "Er. Sivabalaji", r: "Engineer" },
      { img: "06-ar-mohamed-ameen.jpg", n: "Ar. Mohamed Ameen", r: "Architect" },
      { img: "07-ar-mohamed-anas.jpg", n: "Ar. Mohamed Anas", r: "Architect" },
      { img: "08-ar-janani.jpg", n: "Ar. Janani", r: "Architect" },
      { img: "09-saranya-admin.jpg", n: "Saranya", r: "Administration" },
      { img: "10-ar-rufus.jpg", n: "Ar. Rufus", r: "Architect" },
      { img: "11-er-nihal.jpg", n: "Er. Nihal", r: "Engineer" },
      { img: "13-ar-sivalingam.jpg", n: "Ar. Sivalingam", r: "Architect" },
      { img: "14-ar-maaran.jpg", n: "Ar. Maaran", r: "Architect" },
      { img: "15-er-jerry-william-peter.jpg", n: "Er. Jerry William Peter", r: "Engineer" },
      { img: "16-poonusamy-accountant.jpg", n: "Poonusamy", r: "Accounts" },
      { img: "17-er-thirumurugan.jpg", n: "Er. Thirumurugan", r: "Engineer" },
      { img: "18-er-raju-kannan.jpg", n: "Er. Raju Kannan", r: "Engineer" },
      { img: "19-er-ravikumar.jpg", n: "Er. Ravikumar", r: "Engineer" },
      { img: "20-er-arunkumar.jpg", n: "Er. Arunkumar", r: "Engineer" },
      { img: "21-er-hari-rithik.jpg", n: "Er. Hari Rithik", r: "Engineer" },
      { img: "22-raja-office-assistant.jpg", n: "Raja", r: "Office Assistant" },
      { img: "23-maari-office-assistant.jpg", n: "Maari", r: "Office Assistant" },
    ],
  },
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
  "Site visit and concept",
  "Design to completion",
];

export const EASE = [0.22, 1, 0.36, 1];
