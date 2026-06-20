export const portfolioData = {
  personal: {
    name: "Gudidevuni Umesh Goud",
    firstName: "Umesh",
    lastName: "Goud",
    avatar: "/profile.png",
    title: "Full Stack Developer",
    educationStatus: "B.Tech Student",
    bio: "Hi, I'm Gudidevuni Umesh Goud 👋 B.Tech Computer Science student specializing in Full Stack Development. Passionate about building scalable web applications and solving real-world problems through technology.",
    resumeUrl: "/resume.pdf",
    contact: {
      email: "gudidavuniumeshgoud@gmail.com",
      phone: "+91 9182623384",
      location: "Hyderabad, India",
      linkedin: "https://www.linkedin.com/in/gudidevuniumeshgoud",
      github: "https://github.com/gudidevuniumeshgoud-lab",
    }
  },
  stats: [
    { label: "Projects Completed", value: "3+", desc: "Responsive MERN apps" },
    { label: "Technologies Learned", value: "10+", desc: "Languages & Frameworks" },
    { label: "B.Tech Student", value: "3rd Year", desc: "Specializing in Full Stack" },
    { label: "Actively Seeking", value: "Internships", desc: "Or Software Dev roles" }
  ],
  skills: {
    frontend: [
      { name: "HTML", percentage: 95 },
      { name: "CSS", percentage: 90 },
      { name: "JavaScript", percentage: 90 },
      { name: "React", percentage: 85 },
      { name: "Tailwind CSS", percentage: 90 },
    ],
    backend: [
      { name: "Node.js", percentage: 80 },
      { name: "Express.js", percentage: 85 },
    ],
    database: [
      { name: "MongoDB", percentage: 80 },
      { name: "MySQL", percentage: 75 },
    ],
    tools: [
      { name: "Git", percentage: 85 },
      { name: "GitHub", percentage: 90 },
      { name: "Postman", percentage: 80 },
      { name: "VS Code", percentage: 95 },
    ]
  },
  projects: {
    featured: {
      title: "Millet Roti Delivery Startup Website",
      category: "Full Stack",
      description: "A subscription-based and on-demand online ordering platform for healthy millet rotis. Features an intuitive customer ordering portal, an interactive delivery tracking timeline, and an administrative dashboard for order management.",
      features: [
        "Interactive ordering system and subscription plan selector",
        "Secure User Authentication and Authorization",
        "Real-time order status tracking",
        "Admin control panel for inventory and dispatch management"
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      image: "/millet_roti.png",
      github: "https://github.com/gudidevuniumeshgoud-lab/millet-roti-delivery",
      live: "https://millet-roti-delivery.vercel.app"
    },
    others: [
      {
        title: "Student Management System",
        category: "Full Stack",
        description: "A secure dashboard for educational institutions to record student profiles, manage grade books, log daily attendance, and print report cards.",
        tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
        github: "https://github.com/gudidevuniumeshgoud-lab/student-manager",
        live: "https://student-manager.vercel.app",
        color: "from-blue-600 to-cyan-500"
      },
      {
        title: "Local Events Platform",
        category: "Full Stack",
        description: "A full stack web application for hosting, searching, and managing local community events, with user registration, RSVPs, category filters, and detail pages.",
        tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Vercel"],
        github: "https://github.com/gudidevuniumeshgoud-lab",
        live: "https://local-events-platform-3tn3.vercel.app",
        color: "from-emerald-500 to-teal-400"
      },
      {
        title: "Task Management Application",
        category: "Utility",
        description: "An interactive Kanban board that lets users organize, categorize, drag-and-drop, and prioritize personal projects. Saves configurations to LocalStorage.",
        tech: ["React", "Framer Motion", "LocalStorage"],
        github: "https://github.com/gudidevuniumeshgoud-lab/task-board",
        live: "https://task-board.vercel.app",
        color: "from-purple-600 to-pink-500"
      }
    ]
  },
  education: [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Lovely Professional University, Punjab, India",
      timeline: "Aug 2025 - Present",
      scoreType: "Status",
      scoreValue: "Active / Pursuing",
      details: "Specializing in software design and analysis. Focusing on algorithms, large-scale systems, and advanced full stack paradigms."
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      institution: "T.R.R Institute of Technology, Hyderabad, Telangana",
      timeline: "Sep 2022 - May 2025",
      scoreType: "CGPA",
      scoreValue: "8.83 / 10.0",
      details: "Gained core fundamentals in procedural coding, object-oriented concepts, databases, operating systems, and network protocols."
    },
    {
      degree: "Matriculation (Secondary School)",
      institution: "City Model High School, Hyderabad, Telangana",
      timeline: "Completed May 2022",
      scoreType: "CGPA",
      scoreValue: "9.3 / 10.0",
      details: "Broad academic curriculum with a concentration in Science and Mathematics."
    }
  ],
  certifications: [
    {
      name: "Preparing Data for Analysis with Microsoft Excel",
      provider: "Microsoft (Coursera)",
      date: "Nov 23, 2025",
      verificationLink: "https://coursera.org/verify/51PVULO7PVYP",
    },
    {
      name: "Power BI for Beginners: Build your First Report",
      provider: "Coursera Project Network",
      date: "Nov 24, 2025",
      verificationLink: "https://coursera.org/verify/GIPD56KEZG8V",
    },
    {
      name: "Hands-on Bootcamp on Artificial Intelligence",
      provider: "BlockseBlock & OpenxAI",
      date: "Aug 28, 2025",
      verificationLink: "https://blockseblock.com",
    }
  ],
  experience: [
    {
      title: "Academic Projects & MERN Integration",
      role: "Lead Developer / Student Team",
      timeline: "Aug 2025 - Present",
      description: "Designed, architected, and built various full stack systems for academic requirements, including the Millet Roti Delivery startup website and the Student Management System. Managed git workflows, API configurations, and database relations.",
    },
    {
      title: "Smart India Hackathon (SIH) Internal Rounds",
      role: "Core Developer",
      timeline: "Oct 2025",
      description: "Collaborated in a team of 6 to design a technology solution for rural supply chains. Built the React frontend, hooked up state management, and prepared visual interactive flows under a tight 36-hour schedule.",
    },
    {
      title: "Open Source Learning & Technical Workshops",
      role: "Active Participant",
      timeline: "Jan 2024 - Present",
      description: "Attended hands-on workshops on Docker containerization, REST API design, and MongoDB performance tuning. Actively contribute to code documentation repositories and participate in local tech forums.",
    }
  ]
};
