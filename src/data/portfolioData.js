export const personalInfo = {
  name: "Juluru Divya",
  title: "AI/ML Engineer",
  roles: [
    "AI/ML Engineer",
    "Data Scientist",
    "Python Developer",
    "Full-Stack Developer",
    "Deep Learning Enthusiast"
  ],
  summary:
    "Results-driven AI/ML Engineering student with hands-on internship experience in data science, machine learning, and deep learning. I build, train, and deploy ML models achieving 88–96% accuracy across healthcare, agriculture, and computer vision domains. Proficient in Python, TensorFlow, Keras, Scikit-learn, OpenCV, React.js, Node.js, and Flask. Passionate about creating intelligent, data-driven solutions that make a real-world impact.",
  email: "julurudivya05@gmail.com",
  phone: "+91-9346719940",
  location: "Hyderabad, Telangana, India",
  github: "https://github.com/9088Divya",
  linkedin: "https://linkedin.com/in/juluru-divya",
  resumeUrl: "#"
};

export const skills = [
  {
    category: "Programming Languages",
    icon: "code",
    color: "from-violet-500 to-purple-600",
    items: ["Python", "Java", "C", "SQL", "JavaScript"]
  },
  {
    category: "AI/ML Technologies",
    icon: "brain",
    color: "from-primary-500 to-blue-600",
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "CNN", "ANN", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV"]
  },
  {
    category: "Data Science",
    icon: "chart",
    color: "from-emerald-500 to-teal-600",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA", "Feature Engineering", "Hyperparameter Tuning", "Model Evaluation", "Statistical Analysis"]
  },
  {
    category: "Web Development",
    icon: "web",
    color: "from-amber-500 to-orange-600",
    items: ["React.js", "Node.js", "Flask", "HTML5", "CSS3", "REST APIs", "JavaScript"]
  },
  {
    category: "Cloud & DevOps",
    icon: "cloud",
    color: "from-sky-500 to-cyan-600",
    items: ["AWS EC2", "Git", "GitHub", "VS Code", "Jupyter Notebook", "Model Deployment", "SDLC"]
  },
  {
    category: "Core Computer Science",
    icon: "cpu",
    color: "from-rose-500 to-pink-600",
    items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    category: "Soft Skills",
    icon: "people",
    color: "from-lime-500 to-green-600",
    items: ["Problem-Solving", "Analytical Thinking", "Team Collaboration", "Communication", "Leadership", "Time Management"]
  }
];

export const experience = [
  {
    role: "Data Science Intern",
    company: "Technology Learning Center",
    location: "Hyderabad, India",
    period: "Feb 2024 – Apr 2024",
    type: "Internship",
    bullets: [
      "Engineered and trained ML models using Python & Scikit-learn; improved model accuracy by 10% through systematic feature engineering, data preprocessing, and hyperparameter tuning.",
      "Executed EDA on real-world datasets; created 10+ data visualizations using Matplotlib and Pandas to communicate actionable insights to stakeholders.",
      "Automated end-to-end data science pipeline (collection → preprocessing → training → evaluation), reducing analysis cycle time by 30%."
    ]
  }
];

export const projects = [
  {
    title: "Driver Drowsiness Detection System",
    description: "Real-time computer vision system that detects driver drowsiness using Eye Aspect Ratio (EAR) algorithm and facial landmark analysis, triggering automated audio-visual alerts for road safety.",
    tech: ["Python", "OpenCV", "Dlib", "Machine Learning", "Computer Vision"],
    accuracy: "95%+",
    accuracyLabel: "Detection Accuracy",
    features: ["Real-time facial landmark tracking", "EAR-based drowsiness detection", "Automated audio-visual alerts", "Low-latency inference"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Computer Vision",
    year: "2024",
    color: "from-violet-600 to-purple-700",
    icon: "🚗"
  },
  {
    title: "Potato Disease Detection System",
    description: "CNN-based deep learning model for classifying potato leaf diseases from images. Applied data augmentation and transfer learning to achieve high generalization across unseen data.",
    tech: ["Python", "TensorFlow", "CNN", "Deep Learning", "OpenCV"],
    accuracy: "92%",
    accuracyLabel: "Classification Accuracy",
    features: ["CNN architecture", "Data augmentation pipeline", "Transfer learning", "Image preprocessing"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Deep Learning",
    year: "2025",
    color: "from-emerald-600 to-teal-700",
    icon: "🌿"
  },
  {
    title: "AI-Powered Healthcare Prediction System",
    description: "Predictive healthcare system using ensemble ML algorithms for disease risk estimation. End-to-end pipeline covering feature engineering, preprocessing, and model evaluation.",
    tech: ["Python", "Scikit-learn", "Pandas", "Machine Learning", "Flask"],
    accuracy: "88%",
    accuracyLabel: "Prediction Accuracy",
    features: ["Ensemble ML algorithms", "End-to-end ML pipeline", "Disease risk scoring", "Feature importance analysis"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Healthcare AI",
    year: "2026",
    color: "from-blue-600 to-indigo-700",
    icon: "🏥"
  },
  {
    title: "Breast Cancer Detection System",
    description: "Binary classification model deployed on AWS EC2 to distinguish benign from malignant tumors in real time. Exposed as a hosted REST API endpoint for live predictions.",
    tech: ["Python", "Scikit-learn", "Pandas", "AWS EC2", "REST API"],
    accuracy: "96%",
    accuracyLabel: "Detection Accuracy",
    features: ["Binary classification", "AWS EC2 deployment", "REST API endpoint", "Real-time predictions"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Healthcare AI + Cloud",
    year: "2026",
    color: "from-rose-600 to-pink-700",
    icon: "🔬"
  },
  {
    title: "Crop Recommendation System",
    description: "Full-stack web application using React.js and Node.js to deliver real-time crop recommendations based on soil nutrient levels, pH, and environmental parameters.",
    tech: ["React.js", "Node.js", "HTML", "CSS", "JavaScript"],
    accuracy: null,
    accuracyLabel: null,
    features: ["Soil nutrient analysis", "Real-time recommendations", "Interactive React UI", "RESTful Node.js backend"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Full-Stack",
    year: "2026",
    color: "from-amber-600 to-orange-700",
    icon: "🌾"
  },
  {
    title: "Financial Tracker",
    description: "Full-stack finance management application with Flask and SQL for income/expense tracking, budget monitoring, and interactive data dashboards for financial planning.",
    tech: ["Python", "Flask", "SQL", "HTML", "CSS", "JavaScript"],
    accuracy: null,
    accuracyLabel: null,
    features: ["Income/expense tracking", "Budget monitoring", "Interactive dashboards", "SQL database backend"],
    github: "https://github.com/9088Divya",
    demo: null,
    category: "Full-Stack",
    year: "2026",
    color: "from-sky-600 to-cyan-700",
    icon: "💰"
  }
];

export const achievements = [
  {
    title: "NSF Scholarship Recipient",
    description: "Awarded the National Science Foundation (NSF) Scholarship in recognition of outstanding academic excellence and commitment to research and innovation in science and technology.",
    icon: "🏆",
    color: "from-amber-500 to-yellow-600"
  },
  {
    title: "Smart India Hackathon Participant",
    description: "Selected for India's largest national-level hackathon (SIH); contributed to a cross-functional team building an innovative technology solution for a real government problem statement.",
    icon: "🇮🇳",
    color: "from-orange-500 to-red-600"
  },
  {
    title: "Cognizant Hackathon Participant",
    description: "Collaborated in a team to design and develop an AI/ML solution within strict time constraints, demonstrating leadership, agile teamwork, and creative problem-solving skills.",
    icon: "⚡",
    color: "from-blue-500 to-indigo-600"
  }
];

export const certifications = [
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia · Forage",
    date: "Feb 2025",
    color: "from-green-600 to-emerald-700",
    icon: "📊"
  },
  {
    name: "Introduction to Large Language Models",
    issuer: "Google",
    date: "Feb 2025",
    color: "from-blue-600 to-sky-700",
    icon: "🤖"
  },
  {
    name: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata · Forage",
    date: "Feb 2025",
    color: "from-violet-600 to-purple-700",
    icon: "✨"
  }
];

export const education = [
  {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    school: "University College of Engineering, Osmania University",
    location: "Hyderabad, India",
    period: "2024 – 2027",
    gpa: "8.6 / 10",
    coursework: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Machine Learning", "Deep Learning", "Computer Vision"]
  },
  {
    degree: "Diploma in Computer Science Engineering",
    school: "Samskruti Polytechnic",
    location: "Hyderabad, India",
    period: "2021 – 2024",
    gpa: null,
    coursework: []
  }
];
