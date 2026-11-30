export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Committee', href: '/committee' },
  { label: 'Members', href: '/members' },
  { label: 'Events', href: '/events' },
  { label: 'Awards', href: '/awards' },
  { label: 'Student Chapters', href: '/student-chapters' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' }
];

export const siteConfig = {
  name: "The Indian Institute of Metals",
  chapter: "Bhubaneswar Chapter",
  fullName: "The Indian Institute of Metals • Bhubaneswar Chapter",
  tagline: "Advancing Metallurgy, Mineral Processing & Advanced Materials in Odisha",
  affiliation: "Affiliated to IIM Head Office, Kolkata (iim-india.net)",
  secretariat: "Old HEM Building, CSIR – Institute of Minerals and Materials Technology, Bhubaneswar 751013, Odisha",
  email: "iimbhubaneswarchapter@gmail.com",
  phone: "+91 88478 34015",
  timing: "Mon - Fri: 9:30 AM - 5:30 PM IST",
  social: {
    facebook: "https://www.facebook.com/TheIndianInstituteofMetals",
    twitter: "https://twitter.com/IIM_HeadOffice",
    instagram: "https://www.instagram.com/indianinstituteofmetals",
    youtube: "https://www.youtube.com/@theindianinstituteofmetals4921",
    linkedin: "https://www.linkedin.com/company/the-indian-institute-of-metals/",
  },
  foundation: {
    year: 1976,
    charterYear: 1978,
    founderChairman: "Prof. P. K. Jena (Director, RRL / CSIR-IMMT - 12 consecutive years)",
    inauguralCohorts: "25-30 Scientists & Engineers inducted from RRL Bhubaneswar",
    foundingCorporatePartners: [
      "Industrial Development Corporation of Odisha (IDCOL)",
      "Ferro Alloys Corporation (FACOR)",
      "Indian Metals & Ferro Alloys (IMFA)",
      "Industrial Promotion and Investment Corporation of Odisha (IPICOL)",
      "National Aluminium Company (NALCO)"
    ]
  }
};

export interface Officer {
  name: string;
  role: string;
  category: 'Apex' | 'Office Bearer' | 'Executive Member' | 'Advisory';
  title: string;
  institution: string;
  email: string;
  location: string;
  bio: string;
  tags: string[];
  image: string;
}

export const committeeMembers: Officer[] = [
  {
    name: "Dr. Bankim Chandra Tripathy",
    role: "Chairman",
    category: "Apex",
    title: "Scientist-G",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "bctripathy@immt.res.in",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: "/assets/images/chairman_dr_b_c_tripathy.png"
  },
  {
    name: "Dr. Bimal Prasad Singh",
    role: "Vice-Chairman",
    category: "Apex",
    title: "Ex Scientist-G",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: "/assets/images/vice_chairman_dr_bimal_prasad_singh.jpg"
  },
  {
    name: "Dr. Chaturmukha Pattnaik",
    role: "Vice-Chairman",
    category: "Apex",
    title: "",
    institution: "IIM Bhubaneswar Chapter",
    email: "",
    location: "Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Sisir Mantry",
    role: "Secretary",
    category: "Apex",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: "/assets/images/secretary_dr_sisir_mantry.png"
  },
  {
    name: "Dr. Deepak Nayak",
    role: "Joint Secretary",
    category: "Office Bearer",
    title: "Scientist-E",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: "/assets/images/joint_secretary_dr_deepak_nayak.jpg"
  },
  {
    name: "Dr. Ajit Panigrahi",
    role: "Joint Secretary",
    category: "Office Bearer",
    title: "Scientist-E",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Manoj Kumar",
    role: "Joint Secretary",
    category: "Office Bearer",
    title: "Scientist-D",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. K. J. Sankaran",
    role: "Treasurer",
    category: "Office Bearer",
    title: "Scientist-E",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Benadict Rakesh",
    role: "Joint Treasurer",
    category: "Office Bearer",
    title: "Scientist-D",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. S. Anwar",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Shri S N Das",
    role: "EC Member",
    category: "Executive Member",
    title: "",
    institution: "NALCO",
    email: "",
    location: "NALCO",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. S. K. Singh",
    role: "EC Member",
    category: "Executive Member",
    title: "Ex Scientist-G",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Anil Chaubey",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-G",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Pradyut Sengupta",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-E",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Shri Debidutta Debasish",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Bhima Rao",
    role: "EC Member",
    category: "Executive Member",
    title: "Ex Scientist-G",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Prof. Animesh Mandal",
    role: "EC Member",
    category: "Executive Member",
    title: "Professor",
    institution: "IIT Bhubaneswar",
    email: "",
    location: "IIT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Silani Sahoo",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Priyanka Rajput",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. J. N. Rath",
    role: "EC Member",
    category: "Executive Member",
    title: "",
    institution: "IIM Bhubaneswar Chapter",
    email: "",
    location: "Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Barsha Dash",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. P. R. Choudhury",
    role: "EC Member",
    category: "Executive Member",
    title: "",
    institution: "NALCO",
    email: "",
    location: "NALCO",
    bio: "",
    tags: [],
    image: ""
  },
  {
    name: "Dr. Shivakumar Angadi",
    role: "EC Member",
    category: "Executive Member",
    title: "Scientist-F",
    institution: "CSIR-IMMT Bhubaneswar",
    email: "",
    location: "CSIR-IMMT Bhubaneswar",
    bio: "",
    tags: [],
    image: ""
  }
];
