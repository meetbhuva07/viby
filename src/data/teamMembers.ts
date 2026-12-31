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
    photo: "/members/meet bhuva.png",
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
    photo: "/members/Dishant Mittha .jpeg",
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
    photo: "/members/Nishit Patel.png",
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
    photo: "/members/Tanmay Patel.jpeg",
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
    photo: "/members/aastha.jpeg",
    initials: "AP",
    variant: 4,
    linkedinUrl: "https://www.linkedin.com/in/aastha-pankhaniya-794132451",
    portfolioUrl: "/work",
  },
  {
    id: "patel-diya",
    name: "Patel Diya",
    role: "Shopify Developer",
    description:
      "Built and maintained custom Shopify stores using Liquid, HTML, CSS, and JS with dynamic theme templates, metafields, and front-end bug fixes.",
    companyName: "Viby Solution",
    photo: "/members/diviya.jpeg",
    initials: "PD",
    variant: 5,
    linkedinUrl: "https://www.linkedin.com/in/diya-patel-bb166b309",
    portfolioUrl: "https://github.com/diyap9270-lang",
  },
  {
    id: "arpit-kevat",
    name: "Arpit Kevat",
    role: "Shopify Developer",
    description:
      "Developing and maintaining responsive web applications using HTML, CSS, JavaScript, PHP, and MySQL with a focus on user-friendly design and efficient database management.",
    companyName: "Viby Solution",
    photo: "/members/arpit.jpeg",
    initials: "AK",
    variant: 6,
    linkedinUrl: "https://www.linkedin.com/in/arpit-kevat-577aa344a",
    portfolioUrl: "https://github.com/arpitkevat3-create",
  },
  {
    id: "isha-nayka",
    name: "Isha Nayka",
    role: "Shopify Developer",
    description:
      "Developing and maintaining responsive web applications using HTML, CSS, JavaScript, PHP, and MySQL with a focus on user-friendly design and efficient database management.",
    companyName: "Viby Solution",
    photo: "/members/isha.jpeg",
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
    photo: "/members/Tiya Patel.png",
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
    photo: "/members/Krisha Tandel.png",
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
    photo: "/members/KEVAL ANDARPA.png",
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
    photo: "/members/Meet Godvani.png",
    initials: "GM",
    variant: 11,
    linkedinUrl: "https://www.linkedin.com/in/meet-godvani-456587457",
    portfolioUrl: "https://github.com/MeetGodvani",
  },
  {
    id: "hemisha-bharwad",
    name: "Bharwad Hemisha",
    role: "Full Stack Developer",
    description:
      "Full Stack Developer skilled in HTML, CSS, JavaScript, React, Node.js, and MongoDB. Building complete responsive websites and web apps from frontend to backend.",
    companyName: "Viby Solution",
    photo: "/members/Hemee Bharwad.jpeg",
    initials: "BH",
    variant: 12,
    linkedinUrl: "https://www.linkedin.com/in/hemisha-bharwad-2b6a66457/",
    portfolioUrl: "https://github.com/hemiibharwad5-afk",
  },
  {
    id: "kinjal-bharwad",
    name: "Bharwad Kinjal",
    role: "Full Stack Developer",
    description:
      "Full Stack Developer experienced in building modern web apps using HTML, CSS, JavaScript, React, Node.js, and MongoDB with focus on performance and user experience.",
    companyName: "Viby Solution",
    photo: "/members/Kinjal Bharwad.png",
    initials: "BK",
    variant: 13,
    linkedinUrl: "https://www.linkedin.com/in/kinjal-bharwad-02873b458/",
    portfolioUrl: "https://github.com/kiinjal02",
  },
  {
    id: "prit-patel",
    name: "Prit Patel",
    role: "MERN Stack Intern",
    description:
      "Learning the MERN Stack to develop full-stack web applications using MongoDB, Express.js, React.js, and Node.js with hands-on frontend and backend APIs.",
    companyName: "Viby Solution",
    photo: "/members/Prit Patel.webp",
    initials: "PP",
    variant: 14,
    linkedinUrl: "http://www.linkedin.com/in/prit-patel-092541410",
    portfolioUrl: "https://github.com/Prit89",
  },
  {
    id: "hari-ranpriya",
    name: "Ranpriya Harikrishna",
    role: "Full Stack Developer Intern",
    description:
      "Working on website development, building responsive frontend pages, integrating components, fixing bugs, and collaborating with team members using Git and GitHub.",
    companyName: "Viby Solution",
    photo: "/members/Hari Ranpriya.png",
    initials: "RH",
    variant: 15,
    linkedinUrl: "https://www.linkedin.com/in/hari-ranpriya-9965313a8",
    portfolioUrl: "https://github.com/harikeushna",
  },
  {
    id: "jayakumari-mahajan",
    name: "Jayakumari Sopan Mahajan",
    role: "E-commerce Executive",
    description:
      "Manage e-commerce operations, product listings, pricing, inventory, SEO, A+ content, product images, marketplace updates, and Amazon, Flipkart, Myntra & Shopify accounts.",
    companyName: "Naman Arts",
    companyLogo: "/logos/namn arts.png",
    photo: "/members/Jayakumari sopan mahajan.jpeg",
    initials: "JM",
    variant: 16,
    linkedinUrl: "https://www.linkedin.com/in/jaya-mali",
    portfolioUrl: "https://jiya-fashion-6622.myshopify.com/",
  },
  {
    id: "ahmed-bhayat",
    name: "Ahmed Bhayat",
    role: "Full Stack Developer Intern",
    description:
      "Worked on AI Jamin’s website and mobile application, contributing to both frontend and backend development. Also developed the initial version of the Viby website.",
    companyName: "Viby Solution",
    photo: "/members/user.jpg",
    initials: "AB",
    variant: 17,
    linkedinUrl: "https://www.linkedin.com/",
    portfolioUrl: "",
  },
  {
    id: "mahenoor-shaikh",
    name: "Mahenoor Shaikh",
    role: "Full Stack Developer Intern",
    description:
      "Worked on AI Jamin’s website and mobile application, contributing to both frontend and backend development. Also developed the initial version of the Broker Streets Platform.",
    companyName: "Viby Solution",
    photo: "/members/user.jpg",
    initials: "MS",
    variant: 18,
    linkedinUrl: "https://www.linkedin.com/",
    portfolioUrl: "",
  },
  {
    id: "zaid-shaikh",
    name: "Zaid Shaikh",
    role: "UI / UX Designer Intern",
    description:
      "Worked at Kizzo as a Graphic Designer, creating website graphics and visual assets. Utilised Canva, Nano Banana tools to develop creative and engaging visual content.",
    companyName: "Viby Solution",
    photo: "/members/user.jpg",
    initials: "ZS",
    variant: 19,
    linkedinUrl: "https://www.linkedin.com/in/zaid-shaikh-a03aa5373/",
    portfolioUrl: "",
  },
  {
    id: "dhruv-dhimmar",
    name: "Dhruv Dhimmar",
    role: "Graphic Designer Intern",
    description:
      "Worked at Kizzo, specialising in AI-powered image and video generation using tools such as Nano Banana, Veo, and Flash. Also created creative designs and visual assets using Canva.",
    companyName: "Viby Solution",
    photo: "/members/user.jpg",
    initials: "DD",
    variant: 20,
    linkedinUrl: "https://www.linkedin.com/in/",
    portfolioUrl: "",
  },
];
