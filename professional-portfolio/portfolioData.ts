import { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  name: "Nachapol Polyiam",
  headline: "Computer Science Student at PolyU | Aspiring Cybersecurity & Web3 Engineer",
  bio: "A Computer Science honors student with a proven track record in full-stack development, database engineering, and system security. Actively exploring the intersection of distributed ledger technologies, smart contract auditing, and robust data protection strategies.",
  profilePictureUrl: "/assets/profile.jpg",

  resumeDownloads: {
    pdf: "/assets/nachapol_polyiam_resume.pdf",
    docx: "/assets/nachapol_polyiam_resume.docx"
  },

  socials: {
    email: "24108273d@connect.polyu.hk",
    phone: "(852) 6581 4025",
    location: "8th Victory Avenue, Kowloon, Hong Kong",
    linkedin: "https://www.linkedin.com/in/nachapolpolyiam",
    github: "https://github.com/PushinP44"
  },

  academicHistory: [
    {
      institution: "The Hong Kong Polytechnic University (PolyU)",
      degree: "B.Sc. (Hons) Computer Science",
      duration: "Sep 2024 — Aug 2028 (Expected)",
      logoUrl: "/assets/logos/polyu.png",
      details: [
        "Recipient of the prestigious Merit Entrance Scholarship.",
        "Focusing technical tracks toward Systems Programming, Cryptography, and Advanced Data Structures."
      ]
    },
    {
      institution: "Mahidol Wittayanusorn School",
      degree: "Thai Mathayom Suksa (High School)",
      duration: "May 2021 — Feb 2024",
      logoUrl: "/assets/logos/mwits.png",
      details: [
        "Graduated with an outstanding cumulative GPA of 3.84 / 4.00.",
        "Awarded full Entrance Scholarship based on competitive academic evaluation."
      ]
    }
  ],

  workExperience: [
    {
      company: "Eat100 Limited",
      role: "R&D Intern",
      location: "Central, Hong Kong",
      duration: "Jun 2025 — Jul 2025",
      bullets: [
        "Built a Firebase-integrated admin panel featuring auto-scheduled messaging and real-time sales analytics using JavaScript, HTML, and CSS, consolidating 20+ legacy functions and heavily reducing operational overhead.",
        "Strengthened database security postures by auditing and re-architecting production Firestore security rules, eliminating unauthorized read/write paths."
      ]
    }
  ],

  projects: [
    {
      title: "PolyU Campus Simulation System",
      description: "A robust multi-tier digital simulation managing student, staff, and admin identities.",
      techStack: ["Java", "C++", "Security Architecture"],
      bullets: [
        "Implemented advanced data-protection strategies to safeguard sensitive user information across all layers.",
        "Engineered role-gated, multi-tier authentication boundaries preventing horizontal and vertical privilege escalation."
      ]
    },
    {
      title: "ATSHM Student Portal",
      description: "A highly responsive web application serving over 180 active members of the student association.",
      techStack: ["React", "Firebase Auth", "Firestore", "Node.js"],
      bullets: [
        "Delivered a streamlined user experience, reducing onboarding and event registration friction by 60%.",
        "Engineered a comprehensive role-gated admin dashboard complete with real-time scoreboards, complex data visualizations, and secure CRUD operations."
      ]
    },
    {
      title: "IoT-Based Knee Support System",
      description: "An integrated hardware/software health-tech device aimed at injury mitigation for the elderly.",
      techStack: ["ESP32", "Arduino", "MPU 6050", "Machine Learning"],
      bullets: [
        "Designed and built an edge prototype reading high-frequency telemetry via an MPU 6050 accelerometer/gyroscope.",
        "Utilized lightweight embedded machine learning models to identify anomaly fall patterns and trigger instantaneous protective mechanisms."
      ]
    }
  ],

  awards: [
    "1st Award — VU Hackathon 2022 (Technology & Innovation for the Future of KORAT Wellness City)",
    "Top 6 Finalist — InnoQuest Challenge by INTkathon X TSIN",
    "Selected Competitor — SCBX x AIAT International Online Hackathon 2025 (Super AI Engineer Season 5)"
  ],

  leadership: [
    {
      organization: "Association of Thai Students in Hong Kong SAR and Macau SAR",
      role: "Vice President of Member Relations & Youth Development",
      duration: "Aug 2025 — Present",
      bullets: [
        "Orchestrated the complete engineering migration of the association's core membership database from Google Sheets to Firebase, vastly improving data query speeds and system scalability for 180+ active members.",
        "Spearheaded the technical roadmap, launch strategy, and ongoing updates of the official student portal infrastructure."
      ]
    }
  ],

  careerPursuits: {
    targetRoles: [
      "Cybersecurity Engineer",
      "Smart Contract Auditor / Blockchain Developer",
      "R&D Software Engineer"
    ],
    focusAreas: [
      "Smart Contract Security & Decentralized Applications (dApps)",
      "Identity Management & Zero-Knowledge Frameworks",
      "Penetration Testing & Secure Database Infrastructure"
    ],
    coreSkills: [
      "Python", "C++", "Java", "JavaScript", "SQL", "Arduino"
    ],
    frameworksTools: [
      "React", "Node.js", "Firebase Suite", "Git", "ESP32 Ecosystem", "Next.js", "TailwindCSS"
    ]
  }
};