export const portfolioData = {
  personal: {
    name: "Raj Tilak Singh",
    role: "BCA Student",
    bio: "I build intelligent AI-powered applications using Machine Learning, Deep Learning and Full Stack technologies. Passionate about solving real-world problems through clean, scalable and innovative solutions.",
    cvUrl: "/Raj_Tilak_Singh_Resume.pdf",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/rac2-3",
        icon: "Github"
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rajtilak782",
        icon: "Linkedin"
      },
      {
        name: "HackerRank",
        url: "https://www.hackerrank.com/profile/rajtilak_msb",
        icon: "Code2"
      },
      {
        name: "Email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=rajtilak.msb@gmail.com",
        icon: "Mail"
      }
    ]
  },
  skills: [
    { name: "Python", category: "AI & Programming", level: 92, experience: "2+ Years" },
    { name: "Java", category: "Programming", level: 85, experience: "2 Years" },
    { name: "Machine Learning", category: "Artificial Intelligence", level: 88, experience: "1.5+ Years" },
    { name: "Deep Learning", category: "Artificial Intelligence", level: 82, experience: "1+ Year" },
    { name: "MySQL", category: "Databases", level: 86, experience: "2 Years" },
    { name: "MongoDB", category: "Databases", level: 84, experience: "1.5 Years" },
    { name: "HTML", category: "Frontend", level: 95, experience: "3 Years" },
    { name: "CSS", category: "Frontend", level: 90, experience: "3 Years" },
    { name: "JavaScript", category: "Frontend", level: 88, experience: "2.5 Years" },
    { name: "React.js", category: "Frontend", level: 87, experience: "2 Years" },
    { name: "Node.js", category: "Backend", level: 82, experience: "1.5 Years" }
  ],
  education: [
    {
      id: 2,
      degree: "Bachelor of Computer Application (BCA)",
      specialization: "Computer Applications & Software Development",
      institution: "Netaji Subhas University",
      location: "Jamshedpur, Jharkhand",
      date: "July 2025",
      grade: "7.27 / 10.0 CGPA",
      status: "Completed",
      description: "Graduated with strong foundations in Data Structures, Algorithms, Web Technologies, Database Systems, and Object-Oriented Programming."
    }
  ],
  experience: [
    {
      id: 1,
      role: "Data Analytics Intern",
      company: "BharatCares - AICTE — IBM SkillsBuild",
      duration: "17th Aug 2026 - 30th Sep 2026",
      type: "Internship",
      description: [
        "Performed data cleaning, data wrangling, and data preprocessing for analysis.",
        "Conducted Exploratory Data Analysis (EDA) to identify patterns and generate data-driven insights.",
        "Applied predictive modeling and supervised machine learning techniques, including regression and classification.",
        "Explored unsupervised learning and clustering techniques and created data visualizations using Power BI/Tableau."
      ],
      techStack: ["Python", "Power BI", "Tableau", "Scikit-learn", "Pandas"]
    },
    {
      id: 1,
      role: "Full Stack Developer",
      company: "ConsultIT Technologies Pvt Ltd",
      duration: "3rd Sep 2024 - 2nd Nov 2024",
      type: "Internship",
      description: [
        "Developed and maintained dynamic web interfaces using React.js and modern CSS practices.",
        "Built modular backend endpoints and connected REST APIs with Node.js.",
        "Optimized frontend performance, state management, and cross-browser responsiveness."
      ],
      techStack: ["React.js", "Node.js", "JavaScript", "HTML5/CSS3", "Git"]
    }
  ],
  certificates: [
    {
      id: 1,
      title: "Azure AI Apps and Agents Developer Associate",
      company: "Microsoft",
      date: "21 August 2026",
      link: "https://learn.microsoft.com/en-in/users/RajTilakSingh-2129/credentials/BD7B31F0CE91E7DC?ref=https%3a%2f%2fwww.linkedin.com%2f",
      skills: ["Azure AI solution", "Generative AI and agentic solutions", "Computer vision", "Text analysis", "Information extraction"]
    },
    {
      id: 2,
      title: "Machine Learning with Python",
      company: "IBM",
      date: "26 June 2026",
      link: "https://courses.ibmmooc.skillsnetwork.site/certificates/0718e9739528499e88bdac4d113589d4",
      skills: ["Python", "Supervised Learning", "Unsupervised Learning", "Scikit-Learn", "Model Evaluation"]
    },
    {
      id: 3,
      title: "MongoDB Basics for Students",
      company: "MongoDB",
      date: "29 June 2026",
      link: "https://www.credly.com/badges/43d4e989-b54c-49e7-94d9-80e2c3afbcee/public_url",
      skills: ["NoSQL Databases", "MongoDB CRUD", "Aggregation Pipelines", "Data Modeling"]
    },
    {
      id: 4,
      title: "Agentic AI Certified Foundations Associate",
      company: "Oracle",
      date: "04 August 2026",
      link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=02081E459489EFDF3A0148B76263D82C262F97EB126180B0CD96439B346A48D8",
      skills: ["Artificial Intelligence", "Generative AI", "LangChain", "Model Context Protocol", "OCI"]
    }
  ],
  projects: [
    {
      id: 1,
      title: "AttendAI - AI Powered Smart Attendance System",
      category: "AI/ML",
      description: "AI-powered attendance management system that uses Face Recognition and Voice Recognition to automate classroom attendance. Built with Streamlit and Supabase, featuring teacher/student dashboards, secure authentication, and real-time attendance reports.",
      techStack: ["Python", "Streamlit", "OpenCV", "Supabase", "PostgreSQL", "Scikit-learn"],
      github: "https://github.com/rac2-3/attendai-smart-attendance-main",
      live: "https://attend-ai-landing-page-dun.vercel.app/"
    },
    {
      id: 2,
      title: "Weather App",
      category: "Full Stack",
      description: "A responsive weather application built with React.js that fetches real-time weather information using the OpenWeather API. Users can search for any city and view temperature, humidity, wind speed, and current weather conditions.",
      techStack: ["React.js", "JavaScript", "Bootstrap", "Axios", "OpenWeather API"],
      github: "https://github.com/rac2-3/react-weather-app-main/tree/main",
      live: "https://react-weather-app-main-alpha.vercel.app/"
    },
    {
      id: 3,
      title: "Fruit Slice Game",
      category: "Full Stack",
      description: "Developed an interactive Fruit Slice Game using HTML5, CSS3, JavaScript, and jQuery. The game features dynamic fruit animations, real-time score tracking, life management, sound effects, and game-over functionality, providing an engaging browser-based gaming experience.",
      techStack: ["HTML5", "CSS3", "JavaScript", "jQuery"],
      github: "https://github.com/rac2-3/FruitSlice-Game-jQuery-",
      live: "https://fruit-slice-game-jquery.vercel.app/"
    },
    {
      id: 4,
      title: "AI Real-Time Gym Coach",
      category: "AI/ML",
      description: "Developed a real-time AI fitness coach using MediaPipe pose estimation and Python to detect exercise movements, count repetitions, and analyze workout form. Features detectors for five exercises (Squats, Push-ups, Biceps Curls, Shoulder Press, and Lunges) with live metrics, proactive Groq LLM & gTTS voice coaching, and a SQLite-backed workout history in an interactive Streamlit interface.",
      techStack: ["Python", "Streamlit", "MediaPipe", "OpenCV", "Groq", "LLM", "gTTS", "SQLite"],
      github: "https://github.com/rac2-3/Realtime-Voice-Video-AI-GYM-Trainer",
      live: "https://ai-realtime-gym-coach-web-ten.vercel.app/"
    }   
  ],
  contact: {
    phone: "(+91) 8210533569",
    email: "rajtilak.msb@gmail.com",
    address: "Jamshedpur, Jharkhand, India (Pin - 831001)"
  }
};
