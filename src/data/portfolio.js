// ============================================================================
// CENTRAL PORTFOLIO CONTENT FILE (Single Source of Truth)
// Edit any field below to update your website—no need to edit React components.
// ============================================================================

export const portfolio = {
  personal: {
    name: 'Ashutosh Yadav',
    monogram: 'AY',
    subtitle: 'Cybersecurity Enthusiast | Computer Science Engineering Student',
    headline: 'Exploring Technology. Building Secure Solutions.',
    intro:
      "I'm Ashutosh Yadav, a Computer Science and Engineering student specialising in Cybersecurity. I enjoy exploring technology, understanding security challenges and developing practical solutions. My interests include cybersecurity, network security, vulnerability research and software development. I believe in continuous learning through practical projects, technical challenges and hands-on experimentation.",
    aboutExtended:
      'As a final-year B.Tech Computer Science and Engineering student specialising in Cybersecurity at Parul University, I focus on understanding how systems, networks, and applications operate under the hood—so I can identify weaknesses and build dependable software. My focus combines foundational security practices with hands-on software development.',
    beyondTechnical:
      'Alongside technical coursework and labs, I bring strong communication and interpersonal skills. I am comfortable interacting with diverse groups, explaining technical ideas clearly, contributing actively to discussions, and working effectively in collaborative environments.',
    degree: 'B.Tech in Computer Science & Engineering (Cybersecurity)',
    university: 'Parul University',
    location: 'Gujarat, India',
    graduationYear: '2027',
    status: 'Final-year B.Tech student (8th Semester)',
    // Place your headshot in public/assets/profile/ and update photoPath below (e.g. '/assets/profile/ashutosh.jpg')
    photoPath: '/assets/profile/Ashutosh.png',
    // Place your resume PDF in public/assets/resume/ and update resumePath below
    resumes: [
      {
        label: 'Cybersecurity Resume',
        path: '/assets/resume/Ashutosh_Yadav_Cyber_complete_Resume.pdf',
      },
      {
        label: 'Software Dev Resume',
        path: '/assets/resume/Ashutosh_Yadav_Software_Resume_v1.pdf',
      },
    ],
    interests: [
      'Cybersecurity',
      'Vulnerability Assessment & Penetration Testing',
      'Network Security',
      'Threat Hunting',
      'Security Operations',
      'Cloud Security',
      'Software Development',
      'Programming & Problem Solving',
    ],
  },

  contact: {
    email: 'Ashutoshy917@gmail.com', // Replace with your actual email address
    github: 'https://github.com/AshutoshY07',
    linkedin: 'https://www.linkedin.com/in/ashutosh-yadav-15a0662b3/', // Add your LinkedIn profile URL
    tryhackme: 'https://tryhackme.com/p/DarkSecOps', // Add your TryHackMe profile URL
    closingLine:
      "Interested in cybersecurity, technology and building meaningful solutions. Let's connect.",
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming Languages',
      group: 'Development',
      icon: 'Code2',
      level: 'Familiar',
      skills: ['Python', 'Java', 'SQL'],
    },
    {
      id: 'cs',
      title: 'Database & Computer Science',
      group: 'Development',
      icon: 'Database',
      level: 'Foundational',
      skills: [
        'DBMS Fundamentals',
        'Basic Data Structures & Algorithms',
        'Programming Fundamentals',
        'Problem Solving',
      ],
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      group: 'Security',
      icon: 'Shield',
      level: 'Working Knowledge',
      skills: [
        'Network Security Fundamentals',
        'VAPT Fundamentals',
        'Threat Hunting Fundamentals',
        'Malware Analysis Fundamentals',
        'SIEM Fundamentals',
        'Windows Event Logs',
      ],
    },
    {
      id: 'networking',
      title: 'Networking',
      group: 'Security',
      icon: 'Network',
      level: 'Intermediate',
      skills: ['TCP/IP', 'DNS', 'VPN', 'Networking Fundamentals'],
    },
    {
      id: 'os',
      title: 'Operating Systems',
      group: 'Systems',
      icon: 'MonitorCog',
      level: 'Proficient',
      skills: ['Windows', 'Linux'],
    },
    {
      id: 'scripting',
      title: 'Scripting',
      group: 'Development',
      icon: 'Terminal',
      level: 'Foundational',
      skills: ['Python', 'PowerShell Basics'],
    },
    {
      id: 'cloud',
      title: 'Cloud (AWS)',
      group: 'Systems',
      icon: 'Cloud',
      level: 'Working Knowledge',
      skills: ['AWS Fundamentals', 'IAM', 'S3', 'VPC', 'Subnets'],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      group: 'Security',
      icon: 'Wrench',
      level: 'Hands-On',
      skills: ['Wireshark', 'Metasploit', 'Nessus', 'Git', 'GitHub', 'TryHackMe'],
    },
  ],

  projects: [
    {
      id: 'silo-safety',
      title: 'AI-Driven Silo Safety and Monitoring System',
      badge: 'Spatial IoT • Digital Twin Prototype',
      icon: 'Cpu',
      imagePath: '', // Optional: '/assets/projects/silo-dashboard.png'
      summary:
        'An AI-driven silo safety monitoring prototype combining Spatial IoT concepts and a Digital Twin approach to analyse potential overheating and air-quality risks across a virtual 64-node spatial grid.',
      tech: [
        'ESP32',
        'DHT11',
        'MQ-135',
        'Laravel',
        'PHP',
        'MySQL',
        'HTML',
        'Tailwind CSS',
        'JavaScript',
        'Chart.js',
      ],
      githubUrl: 'https://github.com/AshutoshY07',
      hasInteractiveGrid: true,
      details: [
        'ESP32-based proposed sensor architecture incorporating DHT11 (temperature & humidity) and MQ-135 (air-quality/gas) monitoring.',
        'Laravel (PHP) backend connected to a MySQL database powering a web-based monitoring dashboard.',
        'Virtual 64-node (8×8) spatial grid representing the silo with spatial temperature visualisation.',
        'Flood-Fill based connected hot-zone detection and weighted risk scoring using temperature, gas, and humidity.',
      ],
      accuracyNote:
        'Important Accuracy Note: Sensor readings in this prototype were simulated rather than physically collected from an actual silo. Presented accurately as a technical prototype rather than a production-ready industrial safety solution.',
    },
    {
      id: 'port-scanner',
      title: 'Python Network Port Scanner',
      badge: 'Networking Tool',
      icon: 'Radar',
      imagePath: '', // Optional: '/assets/projects/port-scanner.png'
      summary:
        'A Python-based network port scanning project designed to identify accessible ports on a target host and explore basic network service exposure.',
      tech: ['Python', 'Networking Fundamentals'],
      githubUrl: 'https://github.com/AshutoshY07',
      details: [
        'Scans target host ports using Python to identify accessible network services.',
        'Reinforces practical knowledge of TCP/IP networking fundamentals and port exposure.',
      ],
      accuracyNote: 'Developed for educational and authorized network assessment practice.',
    },
    {
      id: 'web-vuln-finding',
      title: 'Web Application Security Finding',
      badge: 'Independent Security Research',
      icon: 'ShieldAlert',
      imagePath: '',
      summary:
        'Identified a business-logic and price-manipulation vulnerability in a live e-commerce website through manual security testing and HTTP request tampering, followed by direct responsible disclosure.',
      tech: [
        'Manual Security Testing',
        'HTTP Request Inspection',
        'Business-Logic Analysis',
        'Responsible Disclosure',
      ],
      githubUrl: '',
      details: [
        'Conducted manual security testing and HTTP request inspection/tampering.',
        'Identified a business-logic and price-manipulation vulnerability and analysed its potential impact.',
        'Documented the finding clearly and disclosed it responsibly directly to the website owner.',
      ],
      accuracyNote:
        'Sensitive target details and exploit instructions are intentionally omitted. No bug bounty, CVE, company name, or remediation outcome is claimed.',
    },
  ],

  ctfExperience: [
    {
      title: '2nd Position — College Class CTF Competition',
      badge: 'Podium Achievement',
      icon: 'Trophy',
      highlight: true,
      description:
        'Secured 2nd position in a college class Capture The Flag cybersecurity competition through systematic problem solving and hands-on security fundamentals.',
    },
    {
      title: 'TryHackMe Practical Labs & CTFs',
      badge: 'Hands-On Platform',
      icon: 'Flag',
      highlight: false,
      description:
        'Completed multiple Capture The Flag challenges and solved practical rooms/labs on TryHackMe for hands-on exposure to cybersecurity concepts and security tooling.',
      linkKey: 'tryhackme',
    },
    {
      title: 'Programming & Problem-Solving Practice',
      badge: 'Software Engineering',
      icon: 'Code',
      highlight: false,
      description:
        'Practised programming exercises and labs across Python, Java, SQL, and basic Data Structures & Algorithms to build strong problem-solving fundamentals.',
    },
  ],

  achievements: [
    {
      badge: 'Hands-On Security • CTF',
      title: '2nd Position in College Class CTF Competition',
      subtitle: 'College Class Capture The Flag Competition',
      icon: 'Trophy',
      accent: 'electric',
      description:
        'Achieved 2nd place in the college class CTF competition by applying practical cybersecurity concepts and analytical troubleshooting.',
      metrics: [
        { label: 'Placement', value: '2nd Position' },
        { label: 'Category', value: 'Cybersecurity CTF' },
      ],
    },
    {
      badge: 'Elite + Gold • Top 2%',
      title: 'NPTEL — Introduction to Internet of Things (IoT)',
      subtitle: 'IIT Kharagpur through NPTEL • July–October 2026',
      icon: 'Award',
      accent: 'amber',
      description:
        'Earned Elite + Gold certification, ranking in the Top 2% among 82,864 registered candidates.',
      metrics: [
        { label: 'Consolidated Score', value: '94%' },
        { label: 'Assignments', value: '25 / 25' },
        { label: 'Proctored Exam', value: '69 / 75' },
        { label: 'Standing', value: 'Top 2% of 82,864' },
      ],
    },
  ],

  education: [
    {
      period: 'Expected Graduation: 2027',
      status: 'Final-year student (8th Semester)',
      degree: 'B.Tech in Computer Science and Engineering with Specialization in Cybersecurity',
      institution: 'Parul University',
      location: 'Gujarat, India',
      highlights: [
        'Specialising in Cybersecurity alongside core Computer Science and Software Development foundations.',
        'Hands-on academic labs in networking, VAPT fundamentals, SIEM concepts, and practical engineering projects.',
      ],
    },
  ],

  practicalTraining: {
    title: 'Quick Heal Academic Practical Training',
    badge: 'Hands-On Academic Training',
    description:
      'Completed hands-on academic cybersecurity practical training through Quick Heal modules as part of undergraduate coursework—building practical familiarity with defensive and offensive security concepts.',
    points: [
      'Exposure to threat hunting, network security, system & server security, cloud security, and VAPT fundamentals.',
      'Structured academic lab exercises focused on real-world security workflows (academic practical training, not employment).',
    ],
  },

  certifications: [
    { title: 'Certified Threat Hunter', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification?id=QH-0001-706077' },
    { title: 'Cyber Security Analyst', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-366338' },
    { title: 'Network Security Analyst', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-366789' },
    { title: 'Malware Analysis and Reverse Engineering Certification', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-738753' },
    { title: 'Digital Forensics Investigator Examination certificate', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-024563' },
    { title: 'System & Server Security Analyst', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-367373' },
    { title: 'Mobile Application Penetration Testing Certification Examination Certificate', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-359093' },
    { title: 'Cloud Infrastructure & Security Analyst', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-457525' },
    { title: 'VAPT Analyst', issuer: 'Quick Heal', category: 'Quick Heal', imagePath: '', credentialUrl: 'https://lms.quickhealacademy.com/certificates/verification/exam?id=QH-0001-275992' },
    { title: 'Palo Alto Cybersecurity Fundamentals', issuer: 'Palo Alto Networks', category: 'Industry & Academic', imagePath: '', credentialUrl: '' },
    { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', category: 'Industry & Academic', imagePath: '', credentialUrl: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=639EA23606E071463A75EDFE7F603A4BE478BC85979E38FA25DD9AF7B619BED2' },
    { title: 'Mastercard Cybersecurity Job Simulation', issuer: 'Forage', category: 'Industry & Academic', imagePath: '', credentialUrl: 'https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6a3013f49c39ef9820fa58a7_1781537516544_completion_certificate.pdf' },
    { title: 'Introduction to Internet of Things (IoT)', issuer: 'NPTEL, IIT Kharagpur', category: 'Industry & Academic', imagePath: '', credentialUrl: 'https://beta.nptel.ac.in/verify/NOC-SZEZ-3KCS-FWZEX' },
    { title: 'Deloitte Australia Cyber Job Simulation', issuer: 'Forage', category: 'Industry & Academic', imagePath: '', credentialUrl: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6a3013f49c39ef9820fa58a7_1781535956606_completion_certificate.pdf' },
  ],

  interpersonalStrengths: {
    intro:
      'I am comfortable communicating with different people, sharing ideas clearly, participating actively in discussions, and working effectively in collaborative environments.',
    items: [
      'Communication Skills',
      'Interpersonal Communication',
      'Team Collaboration',
      'Adaptability',
      'Active Participation',
      'Problem Solving',
      'Continuous Learning',
    ],
  },

 languages: [
    { name: 'English', proficiency: '' },
    { name: 'Hindi', proficiency: '' },
    { name: 'Punjabi', proficiency: '' },
    { name: 'Haryanvi', proficiency: '' },
    { name: 'Gujarati', proficiency: '' },
  ],
};
