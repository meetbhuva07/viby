export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description?: string;
  companyName: string;
  companyLogo?: string;
  photo?: string;
  initials: string;
  variant: number;
  linkedinUrl: string;
  portfolioUrl: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "meet-bhuva",
    name: "Meet Bhuva",
    role: "Frontend Developer",
    description:
      "Frontend Developer Intern at Viby Solution, gaining practical experience in website development and creating modern, user-friendly web experiences.",
    companyName: "Viby Solution",
    photo:
      "https://drive.google.com/d/open?id=1J09e02dn_ea36OTIhsaLdk0Ln-64Zf63",
    initials: "MB",
    variant: 0,
    linkedinUrl: "https://www.linkedin.com/in/meet-bhuva-4b1220329/",
    portfolioUrl: "https://portfolio-pi-lime-ksv3rmaz15.vercel.app/",
  },
  {
    id: "dishant-mittha",
    name: "Dishant Mittha",
    role: "Fullstack Developer",
    description:
      "Working on fullstack website Bizzconnect for startups with MERN Stack and creating an iOS & Android AI Jamin application in React Native.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/194U1NrGW4s6xTdFVY9Au6fIquzWr60lP",
    initials: "DM",
    variant: 1,
    linkedinUrl: "https://www.linkedin.com/in/dishant-mittha-517b36267/",
    portfolioUrl: "https://project-nn8cv.vercel.app/",
  },
  {
    id: "nishit-patel",
    name: "Nishit Patel",
    role: "Full Stack Developer",
    description:
      "Created a fullstack website Bizzconnect for startups on MERN Stack technology and building a React Native project named AI Jamin.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1kbxpBI3ra3jqsNVbJS0AhbDETGSsDKOd",
    initials: "NP",
    variant: 2,
    linkedinUrl: "https://www.linkedin.com/in/nishit-patel-57627a323",
    portfolioUrl: "https://github.com/Nishit45",
  },
  {
    id: "tanmay-patel",
    name: "Tanmay Patel",
    role: "Full Stack Developer",
    description:
      "Created a fullstack website for startups on MERN Stack and creating an AI Jamin app for Android and iOS in React Native.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1WgsBpfsLMRTjKCKCI_zHJOX07hAdtfUb",
    initials: "TP",
    variant: 3,
    linkedinUrl: "https://www.linkedin.com/in/tanmay-patel-201350254",
    portfolioUrl: "https://tanmay-portfolio-three-kohl.vercel.app/",
  },
  {
    id: "aastha-pankhaniya",
    name: "Aastha Pankhaniya",
    role: "Web Designer",
    description:
      "Creative UI/UX and web design enthusiast pursuing BCA, exploring AI tools and designing modern, user-friendly digital experiences.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1y-UwAGXtoLKQiMWTizSzt9Br5mUi1ChQ",
    initials: "AP",
    variant: 4,
    linkedinUrl: "https://www.linkedin.com/in/aastha-pankhaniya-794132451",
    portfolioUrl: "/work",
  },
  {
    id: "patel-diya",
    name: "Patel Diya",
    role: "Full Stack Developer",
    description:
      "Built and maintained custom Shopify stores using Liquid, HTML, CSS, and JS with dynamic theme templates, metafields, and front-end bug fixes.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1K4r5ApyWHljHldGe529WDE6syAn0o8Ft",
    initials: "PD",
    variant: 5,
    linkedinUrl: "https://www.linkedin.com/in/diya-patel-bb166b309",
    portfolioUrl: "https://github.com/diyap9270-lang",
  },
  {
    id: "arpit-kevat",
    name: "Arpit Kevat",
    role: "Full Stack Developer",
    description:
      "Developing and maintaining responsive web applications using HTML, CSS, JavaScript, PHP, and MySQL with a focus on user-friendly design and efficient database management.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1RKIBdlPaQy5jCMK53-IgzVsbNIB4AkTG",
    initials: "AK",
    variant: 6,
    linkedinUrl: "https://www.linkedin.com/in/arpit-kevat-577aa344a",
    portfolioUrl: "https://github.com/arpitkevat3-create",
  },
  {
    id: "isha-nayka",
    name: "Isha Nayka",
    role: "Full Stack Developer",
    description:
      "Developing and maintaining responsive web applications using HTML, CSS, JavaScript, PHP, and MySQL with a focus on user-friendly design and efficient database management.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1JV-THFlmnFQblRMCeN3b9eP26cz40Fbn",
    initials: "IN",
    variant: 7,
    linkedinUrl: "https://www.linkedin.com",
    portfolioUrl: "https://github.com/naykabharat906-bit",
  },
  {
    id: "patel-tiya",
    name: "Patel Tiya",
    role: "Full Stack Developer",
    description:
      "Developing a full-stack MERN website for online Ayurveda consultations and e-commerce, including patient and doctor registration, authentication, appointment booking, and product shopping.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1nJshyjdgAtfSz9leXv1Jryqkj1ZnlCXw",
    initials: "PT",
    variant: 8,
    linkedinUrl: "https://www.linkedin.com/in/tiya-patel-101b53457",
    portfolioUrl: "https://github.com/PatelTiya-tech",
  },
  {
    id: "krisha-tandel",
    name: "Krisha Tandel",
    role: "Full Stack Developer",
    description:
      "Developing a full-stack MERN website for online Ayurveda consultations and e-commerce, including patient and doctor registration, authentication, appointment booking, and product shopping.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1TOjekDXY6fRe_OlBmoxb4GShyirromrx",
    initials: "KT",
    variant: 9,
    linkedinUrl: "https://www.linkedin.com/in/krisha-tandel-386332402",
    portfolioUrl: "https://github.com/ktan3117-oss",
  },
  {
    id: "andarpa-keval",
    name: "Andarpa Keval",
    role: "Full Stack Developer",
    description:
      "Developing a full-stack MERN website for online Ayurveda consultations and e-commerce, including patient and doctor registration, authentication, appointment booking, and product shopping.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/17P2BajnYI72JLeF3oQHX7P7wQ1obbcdJ",
    initials: "AK",
    variant: 10,
    linkedinUrl: "https://www.linkedin.com/in/keval-andarpa-1370b9380",
    portfolioUrl: "https://github.com/AndarpaKeval-tech",
  },
  {
    id: "godvani-meet",
    name: "Godvani Meet",
    role: "Full Stack Developer",
    description:
      "Developing a full-stack MERN website for online Ayurveda consultations and e-commerce, including patient and doctor registration, authentication, appointment booking, and product shopping.",
    companyName: "Viby Solution",
    photo:
      "https://lh3.googleusercontent.com/d/1A3Bry77wQayZAXccIdwlzc7Z8MwK8FDe",
    initials: "GM",
    variant: 11,
    linkedinUrl: "https://www.linkedin.com/in/meet-godvani-456587457",
    portfolioUrl: "https://github.com/MeetGodvani",
  },
];
