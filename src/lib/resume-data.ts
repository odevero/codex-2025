
export interface ResumeContact {
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  city?: string;
  country?: string;
  blog?: string;
}

export interface ResumeEntry {
  id?: string;
  title: string;
  organization: string;
  location?: string;
  dates: string;
  description: string[];
  tools?: string[];
  programmingLanguages?: string[];
  methodologies?: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  dates: string;
  details?: string[];
}

export interface ResumeData {
  name: string;
  jobTitle: string;
  contact: ResumeContact;
  summary: string;
  experience: ResumeEntry[];
  education: ResumeEducation[];
  projects?: ResumeEntry[];
  skills: string[];
  desiredRoles?: string[];
  industries?: string[];
  spokenLanguages?: string[];
  interests?: string[];
}

// This function is kept for backwards compatibility or future use, but the new data is structured differently.
const parseMultiLineDescription = (text: string | undefined | null): string[] => {
  if (!text || text.trim() === "" || text.toLowerCase() === "(empty)") {
    return [];
  }
  return text.split('\n').map(line => line.startsWith('- ') ? line.substring(2) : line).filter(line => line.trim() !== "");
};

// This function is kept for backwards compatibility or future use.
export const parsePipeSeparatedString = (str: string | undefined | null): string[] => {
  if (!str || str.trim() === "" || str.toLowerCase() === "(empty)") {
    return [];
  }
  return str.split('|').map(item => item.trim()).filter(item => item !== "");
}

// New data source from the updated resume
const newResumeJSON = {
    "General": {
      "Name": "Orso",
      "LastName": "DE VERO",
      "SelfTitle": "SOFTWARE ENGINEER",
      "City": "Madrid",
      "Country": "Spain",
      "Email": "orso.dxwxro@gmail.com",
      "Website": "linkedin.com/in/orso-d-a2a239144/",
      "Profile": "Software Engineer with experience in Python, Lua, and Java, specializing in backend development, database design, and automation. Proven ability to automate processes at work. Demonstrated initiative and versatility, building personal projects involving REST APIs, MySQL, event-driven architectures, and domain-driven modeling. Eager to contribute with creativity, problem-solving skills and a collaborative spirit.",
      "SpokenLanguages": [
        { "language": "Italian", "level": "C2 (Native)" },
        { "language": "English", "level": "B2-C1 (Advanced)" },
        { "language": "Spanish", "level": "B2 (Conversational)" }
      ]
    },
    "WorkExperiences": [
      {
        "Employer": "Joint Services Italy S.r.l.",
        "Title": "Programmer Analyst & Support",
        "BeginDate": "Oct 2021",
        "EndDate": "Current",
        "Description": [
          "Designed and implemented an automated data generation tool to create mock bank records and test data, single-handedly transforming the company's software testing processes from a limited manual approach of 2-7 cases to a more comprehensive and parametric logic to test all possible combinations, significantly increasing test coverage and software quality.",
          "Designed and optimized data extraction processes from Linux machines and Oracle databases (1,000-1,000,000 records).",
          "Provided Level 1 support service to fintech clients for SymphonyAl's NetReveal suite, used for AML, CDD, KYC and WLM processing."
        ]
      },
      {
        "Employer": "Keywords Studios",
        "Title": "Player Support Specialist & Shift Lead (Multiple roles)",
        "BeginDate": "Oct 2015",
        "EndDate": "Oct 2021",
        "Description": [
          "Progressed through roles from Player Support to VIP Support and finally Shift Lead, coordinating support ops for up to 8 concurrent projects within a 100+ member department.",
          "Created a testing framework that improved procedure compliance by 100%.",
          "Acted as a key link between communities and developers, gathering feedback to drive game improvements while providing troubleshooting for agents and high-SLA support for VIP players."
        ]
      }
    ],
    "PersonalProjects": [
      {
        "Title": "Codex Orso: Al-Powered Interactive Resume & Profile",
        "BeginDate": "Jun 2025",
        "EndDate": "Jun 2025",
        "Description": "Prototyped an interactive portfolio app using Firebase Studio and Google Cloud. Used Al to answer questions about the resume and to analyze its compatibility with job offers.",
        "URL": "https://studio--resume-sage-iw2hl.us-central1.hosted.app/"
      },
      {
        "Title": "Live Event Data Coordinator (Volunteer)",
        "BeginDate": "Oct 2023",
        "EndDate": "Nov 2023",
        "Description": "Solved a critical live scoring challenge for an international martial arts tournament by designing and implementing a complex data-entry and ranking system entirely within Google Sheets, handling data from 6 simultaneous operators and generating live rankings. Deployed a critical custom feature in under 30 minutes during the final ceremony. Our two-person team was recognized with the Best Event Management award."
      },
      {
        "Title": "GTA V Mod Scripting Project 2: Backend Integration with RPC System",
        "BeginDate": "Oct 2022",
        "EndDate": "Oct 2023",
        "Description": "Architected a game mod using a fully automated code generation pipeline, which enforced SOLID principles and reduced manual coding and deploying efforts. Implemented a simple server-initiated Remote Procedure Call (RPC) system.",
        "Technologies": [ "MySQL", "Flask", "Lua", "TypeScript", "C#", "MongoDB", "Elm", "Git" ]
      },
      {
        "Title": "GTA V Mod Scripting Project 1: Event-Driven Game Logic",
        "BeginDate": "Jun 2021",
        "EndDate": "Oct 2023",
        "Description": "Owned the lifecycle (from brainstorming to prototyping) of a game mod for GTA V. Learned the FiveM API and designed an event-driven game logic to synchronize server and clients, using functional and object-oriented paradigms, multithreading, network events.",
        "Technologies": [ "MermaidJS", "Lua", "TypeScript", "C#", "Git" ]
      },
      {
        "Title": "Data Science Project",
        "BeginDate": "May 2021",
        "EndDate": "May 2023",
        "Description": "Undertook a data science project to analyze a large dataset and to extract insights. Applied data analysis techniques, including vector distance calculation (Levenshtein distance, with a cache decorator for performance optimization). Developed a suite of Python scripts for data transformation, including database schema generation and conversions between SQL, JSON, HTML, and more formats."
      }
    ],
    "Skills": {
      "LanguagesAndFrameworks": [ "Python", "Lua", "Java", "C#", "SQL", "Bash", "Elm", "Redux.js", "React.js", "HTML", "CSS", "JavaScript", "TypeScript", "Flask" ],
      "DatabasesAndDataTools": [ "MySQL", "Oracle SQL/PL-SQL", "MongoDB", "JSON", "Data Reporting & Visualization (KPIs, Dashboards)" ],
      "DeveloperToolsAndPlatforms": [ "Git", "Linux", "Google Cloud", "Firebase", "JetBrains IDEs", "VS Code", "Jira", "SoapUI" ]
    },
    "EducationAndTraining": [
      {
        "Institution": "University of Padova, Italy",
        "Degree": "Bachelor of Information Engineering",
        "CompletionDate": "Nov 2024",
        "Details": [
          "Thesis: Compatibility Analysis between GDPR and Distributed Ledgers Technology.",
          "Online badge: https://bestr.it/award/show/5ki5EDbaSOq5dyVBX5Lqvg.",
          "Average academic score for computer science courses only: 29.4/30. (Top 2%)"
        ]
      },
      {
        "Institution": "freeCodeCamp",
        "Title": "JavaScript Data Structures and Algorithms",
        "CompletionDate": "May 2022",
        "Description": "300-hour curriculum on JavaScript, React, and Redux for state-managed web applications."
      },
      {
        "Institution": "freeCodeCamp",
        "Title": "Responsive Web Design",
        "CompletionDate": "Feb 2022",
        "Description": "300-hour curriculum on HTML5, CSS3, JQuery, Bootstrap, Flexbox, Grid."
      }
    ]
};

// --- Build the final resumeData object ---
const general = newResumeJSON.General;
const work = newResumeJSON.WorkExperiences;
const projects = newResumeJSON.PersonalProjects;
const skills = newResumeJSON.Skills;
const education = newResumeJSON.EducationAndTraining;

const mapWorkToEntry = (w: typeof work[0]): ResumeEntry => ({
  title: w.Title,
  organization: w.Employer,
  dates: `${w.BeginDate} – ${w.EndDate}`,
  description: w.Description,
});

const mapProjectToEntry = (p: typeof projects[0]): ResumeEntry => ({
  title: p.Title,
  organization: p.URL ? "Personal Project" : "Volunteer", // A simple way to distinguish
  dates: `${p.BeginDate} – ${p.EndDate}`,
  description: Array.isArray(p.Description) ? p.Description : [p.Description],
  tools: p.Technologies,
  location: p.URL ? p.URL : undefined,
});

export const resumeData: ResumeData = {
  name: "Orso De Vero",
  jobTitle: "Software Engineer",
  contact: {
    email: "orso.devero+codex@gmail.com",
    linkedin: general.Website,
    city: general.City,
    country: general.Country,
    blog: "https://orsodevero.altervista.org/",
  },
  summary: "Software Engineer with experience in Python, Lua, and Java, specializing in backend development, database design, and automation. Proven ability to automate processes at work. Demonstrated initiative and versatility, building personal projects involving REST APIs, MySQL, event-driven architectures, and domain-driven modeling. Eager to contribute with creativity, problem-solving skills and a collaborative spirit.",
  experience: work.map(mapWorkToEntry),
  education: education.map(e => ({
    institution: e.Institution,
    degree: e.Degree || e.Title || 'Certification',
    dates: e.CompletionDate,
    details: e.Details || (e.Description ? [e.Description] : [])
  })),
  projects: projects.map(mapProjectToEntry),
  skills: [
    ...skills.LanguagesAndFrameworks,
    ...skills.DatabasesAndDataTools,
    ...skills.DeveloperToolsAndPlatforms,
  ].filter((value, index, self) => self.indexOf(value) === index),
  spokenLanguages: general.SpokenLanguages.map(l => `${l.language} ${l.level}`),
  // The following fields can be derived or added if they exist in future JSON structures
  desiredRoles: [],
  industries: [],
  interests: [],
};


// Legacy generalInfo object, kept for reference or if any part of the app still uses it.
// The primary data source should now be the `resumeData` object above.
export const generalInfo = {
  "Name": "Orso",
  "Last name": "De Vero",
  "Self title": "Junior-Associate Software Engineer",
  "E-mail domain": "gmail.com",
  "E-mail username": "orso.devero+codex",
  "Website domain": "linkedin.com",
  "Website": "in/orso-d-a2a239144/",
  "City": "Madrid",
  "Country": "Spain",
  "Profile": "Methodical and precise professional transitioning into software engineering and cybersecurity. Proficient in Python, SQL, Lua, Linux, Java and comfortable with Agile methodologies, with a proven track record of troubleshooting complex systems and resolving challenging problems for users. Highly versatile and quick to adapt to new technologies, currently advancing expertise through Cisco certifications and hands-on technical projects. I tackle challenges with an open and proactive approach, always curious to go beyond my current limits. I enjoy challenges that allow me to develop my creativity and problem solving skills. I like growing as a team and I don’t mind a fast-paced environment. I want to reach my full potential and help others reach theirs.",
  "Desired Roles": "Backend Engineer|Cybersecurity Analyst|Data Engineer|Full-stack Engineer|Game Developer|Software Engineer|Test & QA Engineer",
  "Programming languages": "Data: Dynamic SQL, JSON, MySQL, Oracle SQL, PL/SQL, XML|General purpose: C/C++, C#, Java, Python|Scripting: Bash, Lua, PowerShell, Python|Specialized: Assembly, Common Lisp, Spreadsheets|Web dev: CSS, HTML, JavaScript, TypeScript",
  "Technical knowledge": "Data science: Aggregation, Analysis, Generation, Mining, Reporting, Visualization|Game dev: Godot, Unity, Unreal Engine|Infrastructure: Microservices, Remote Procedure Calls, Scripting, Virtualization|Networks: Nmap, OpenVPN, Wireshark|OS: Linux|Programming: Data Structures and Algorithms, Debugging, Static Analysis, Unit Testing|Tools: Git, Jira, VS Code|Web dev: API, Bootstrap CSS, Flexbox CSS, Grid CSS, React.js, Redux.js",
  "Methodologies": "Agile practices: Kanban, Scrum|Best practices: 12-Factor Applications, DRY, Clean Code, Continuous Integration, Refactoring|Paradigms: Data-Driven, Event-Driven, Extreme (XP), Functional, Object-Oriented, Test-Driven|Software principles: ACID, KISS, SOLID|Teamwork: Brainstorming, Project Management",
  "Industries": "Cybersecurity|Data Science|Game Development|Software Development|Web Development",
  "Spoken languages": "English|Italian|Spanish",
  "Interests": "Computer Science|Computer Security|Maths|Music|Network Security|Operations Research|Physics|Psychology|Sports"
};


export const generateResumeTextContent = (data: ResumeData): string => {
  let text = `Resume of ${data.name}, ${data.jobTitle}\n\n`;
  text += `Contact: Email: ${data.contact.email}`;
  if (data.contact.phone) text += `, Phone: ${data.contact.phone}`;
  if (data.contact.linkedin) text += `, LinkedIn: ${data.contact.linkedin}`;
  if (data.contact.github) text += `, GitHub: ${data.contact.github}`;
  if (data.contact.portfolio) text += `, Portfolio: ${data.contact.portfolio}`;
  if (data.contact.blog) text += `, Blog: ${data.contact.blog}`;
  if (data.contact.city && data.contact.country) text += `, Location: ${data.contact.city}, ${data.contact.country}`;
  text += `\n\nSummary:\n${data.summary}\n\n`;

  text += "Work Experience:\n";
  data.experience.forEach(exp => {
    text += `- ${exp.title} at ${exp.organization}`;
    if(exp.location) text += ` (${exp.location})`;
    text += `, ${exp.dates}\n`;
    exp.description.forEach(desc => text += `  - ${desc}\n`);
    if (exp.tools && exp.tools.length > 0) text += `    Tools: ${exp.tools.join(', ')}\n`;
    if (exp.programmingLanguages && exp.programmingLanguages.length > 0) text += `    Programming Languages: ${exp.programmingLanguages.join(', ')}\n`;
    if (exp.methodologies && exp.methodologies.length > 0) text += `    Methodologies: ${exp.methodologies.join(', ')}\n`;
    text += "\n";
  });

  if (data.projects && data.projects.length > 0) {
    text += "Personal Projects:\n";
    data.projects.forEach(proj => {
      text += `- ${proj.title}`;
      if(proj.organization) text += ` (${proj.organization})`;
      text += `, ${proj.dates}\n`;
      proj.description.forEach(desc => text += `  - ${desc}\n`);
      if (proj.tools && proj.tools.length > 0) text += `    Tools: ${proj.tools.join(', ')}\n`;
      if (proj.programmingLanguages && proj.programmingLanguages.length > 0) text += `    Programming Languages: ${proj.programmingLanguages.join(', ')}\n`;
      if (proj.methodologies && proj.methodologies.length > 0) text += `    Methodologies: ${proj.methodologies.join(', ')}\n`;
      text += "\n";
    });
  }

  text += "Education & Training:\n";
  data.education.forEach(edu => {
    text += `- ${edu.degree} from ${edu.institution}, ${edu.dates}\n`;
    if (edu.details) edu.details.forEach(detail => text += `  - ${detail}\n`);
    text += "\n";
  });

  text += "Skills:\n";
  text += data.skills.join(", ") + "\n\n";

  if (data.spokenLanguages && data.spokenLanguages.length > 0) {
    text += "Spoken Languages:\n";
    text += data.spokenLanguages.join(", ") + "\n\n";
  }
  
  // These sections are not in the new JSON, but the fields exist in the interface
  if (data.desiredRoles && data.desiredRoles.length > 0) {
    text += "Desired Roles:\n";
    text += data.desiredRoles.join(", ") + "\n\n";
  }
  if (data.industries && data.industries.length > 0) {
    text += "Industries:\n";
    text += data.industries.join(", ") + "\n\n";
  }
  if (data.interests && data.interests.length > 0) {
    text += "Interests:\n";
    text += data.interests.join(", ") + "\n";
  }

  return text;
};
