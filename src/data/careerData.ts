// Shared data for PathFindHers

export const SKILLS_LIST = [
  "Python", "JavaScript / TypeScript", "Java", "C / C++", "SQL & Databases",
  "Cloud Computing", "Machine Learning / AI", "Web Development", "Cybersecurity",
  "Data Analysis", "DevOps / CI-CD", "Mobile Development", "Networking",
  "Embedded Systems", "UI/UX Design",
];

export const CAREER_ROLES = [
  "Data Scientist", "Machine Learning Engineer", "AI Engineer", "Software Developer",
  "Full Stack Developer", "Backend Developer", "Frontend Developer", "DevOps Engineer",
  "Cloud Engineer", "Cybersecurity Analyst", "Data Analyst", "UI/UX Designer",
  "Mobile App Developer", "Embedded Systems Engineer", "Network Engineer",
  "Database Administrator", "QA Engineer", "Systems Architect", "Blockchain Developer",
  "Game Developer", "IoT Engineer", "Site Reliability Engineer", "Technical Writer",
  "Product Manager", "Scrum Master", "Data Engineer", "Computer Vision Engineer",
  "NLP Engineer", "Robotics Engineer", "AR/VR Developer",
];

export const ROLE_DETAILS: Record<string, { description: string; skills: string[]; certifications: string[] }> = {
  "Data Scientist": {
    description: "Analyze complex data to help organizations make better decisions using statistics and ML.",
    skills: ["Python", "SQL & Databases", "Machine Learning / AI", "Data Analysis"],
    certifications: ["Google Data Analytics Certificate", "IBM Data Science Professional", "Coursera ML Specialization"],
  },
  "Machine Learning Engineer": {
    description: "Design and deploy machine learning models at scale in production systems.",
    skills: ["Python", "Machine Learning / AI", "Cloud Computing", "Data Analysis"],
    certifications: ["AWS ML Specialty", "TensorFlow Developer Certificate", "Coursera Deep Learning"],
  },
  "AI Engineer": {
    description: "Build AI-powered applications and integrate intelligent systems into products.",
    skills: ["Python", "Machine Learning / AI", "Cloud Computing", "Web Development"],
    certifications: ["Microsoft AI Engineer Associate", "Google Cloud ML Engineer", "DeepLearning.AI"],
  },
  "Software Developer": {
    description: "Design, develop, and maintain software applications across platforms.",
    skills: ["Java", "JavaScript / TypeScript", "SQL & Databases", "Web Development"],
    certifications: ["Oracle Java SE Certification", "AWS Developer Associate", "Microsoft Azure Developer"],
  },
  "Full Stack Developer": {
    description: "Build both frontend and backend of web applications end-to-end.",
    skills: ["JavaScript / TypeScript", "Web Development", "SQL & Databases", "DevOps / CI-CD"],
    certifications: ["Meta Full Stack Certificate", "freeCodeCamp Certifications", "AWS Developer Associate"],
  },
  "Backend Developer": {
    description: "Build server-side logic, APIs, and database architectures.",
    skills: ["Java", "Python", "SQL & Databases", "DevOps / CI-CD"],
    certifications: ["AWS Developer Associate", "Oracle Java Certification", "MongoDB Developer"],
  },
  "Frontend Developer": {
    description: "Create responsive, accessible user interfaces for web applications.",
    skills: ["JavaScript / TypeScript", "Web Development", "UI/UX Design"],
    certifications: ["Meta Frontend Developer", "Google UX Design", "freeCodeCamp Responsive Web Design"],
  },
  "DevOps Engineer": {
    description: "Streamline development workflows with CI/CD, automation, and infrastructure management.",
    skills: ["DevOps / CI-CD", "Cloud Computing", "Networking", "Python"],
    certifications: ["AWS DevOps Professional", "Docker Certified Associate", "Kubernetes CKA"],
  },
  "Cloud Engineer": {
    description: "Design and manage cloud infrastructure and services.",
    skills: ["Cloud Computing", "Networking", "DevOps / CI-CD", "Python"],
    certifications: ["AWS Solutions Architect", "Google Cloud Engineer", "Azure Administrator"],
  },
  "Cybersecurity Analyst": {
    description: "Protect organizations from cyber threats and security vulnerabilities.",
    skills: ["Cybersecurity", "Networking", "Python", "Cloud Computing"],
    certifications: ["CompTIA Security+", "CEH (Certified Ethical Hacker)", "CISSP"],
  },
  "Data Analyst": {
    description: "Transform raw data into insights through visualization and statistical analysis.",
    skills: ["SQL & Databases", "Data Analysis", "Python"],
    certifications: ["Google Data Analytics", "IBM Data Analyst", "Tableau Desktop Specialist"],
  },
  "UI/UX Designer": {
    description: "Design intuitive and beautiful user experiences for digital products.",
    skills: ["UI/UX Design", "Web Development", "JavaScript / TypeScript"],
    certifications: ["Google UX Design", "Interaction Design Foundation", "Adobe Certified Expert"],
  },
  "Mobile App Developer": {
    description: "Build native and cross-platform mobile applications.",
    skills: ["Mobile Development", "JavaScript / TypeScript", "Java"],
    certifications: ["Google Associate Android Developer", "Meta React Native", "Apple Developer"],
  },
  "Embedded Systems Engineer": {
    description: "Design and program embedded hardware and firmware systems.",
    skills: ["Embedded Systems", "C / C++", "Networking"],
    certifications: ["ARM Accredited Engineer", "Embedded Linux Certification", "IEEE Certifications"],
  },
  "Network Engineer": {
    description: "Design, implement, and manage computer networks.",
    skills: ["Networking", "Cybersecurity", "Cloud Computing"],
    certifications: ["CCNA", "CompTIA Network+", "Juniper JNCIA"],
  },
};

export const PERSONALITY_QUESTIONS = [
  {
    question: "When faced with a problem, you prefer to:",
    options: [
      { text: "Build or fix something with your hands", type: "Realistic" },
      { text: "Research and analyze data to find answers", type: "Investigative" },
      { text: "Brainstorm creative solutions", type: "Artistic" },
      { text: "Discuss with others and find collaborative solutions", type: "Social" },
    ],
  },
  {
    question: "Which activity excites you the most?",
    options: [
      { text: "Assembling circuits or building hardware", type: "Realistic" },
      { text: "Solving complex mathematical puzzles", type: "Investigative" },
      { text: "Designing a beautiful website layout", type: "Artistic" },
      { text: "Teaching or mentoring someone", type: "Social" },
    ],
  },
  {
    question: "In a team project, you naturally take on the role of:",
    options: [
      { text: "The one who implements and tests things", type: "Realistic" },
      { text: "The researcher who gathers all the facts", type: "Investigative" },
      { text: "The one who creates presentations and visuals", type: "Artistic" },
      { text: "The team coordinator and communicator", type: "Social" },
    ],
  },
  {
    question: "Your ideal work environment is:",
    options: [
      { text: "A lab or workshop with tools and equipment", type: "Realistic" },
      { text: "A quiet space with books and data", type: "Investigative" },
      { text: "A creative studio with freedom to explore", type: "Artistic" },
      { text: "An open office with lots of collaboration", type: "Social" },
    ],
  },
  {
    question: "What do you value most in a career?",
    options: [
      { text: "Tangible results and practical impact", type: "Realistic" },
      { text: "Intellectual challenge and discovery", type: "Investigative" },
      { text: "Creative freedom and self-expression", type: "Artistic" },
      { text: "Helping others and making a difference", type: "Social" },
    ],
  },
  {
    question: "When learning something new, you prefer to:",
    options: [
      { text: "Jump in and try it hands-on", type: "Realistic" },
      { text: "Read documentation and understand the theory first", type: "Investigative" },
      { text: "Explore examples and get inspired", type: "Artistic" },
      { text: "Learn with a group or study partner", type: "Social" },
    ],
  },
  {
    question: "Which weekend activity sounds most appealing?",
    options: [
      { text: "Building a Raspberry Pi project", type: "Realistic" },
      { text: "Watching a documentary about space or science", type: "Investigative" },
      { text: "Taking photos or creating digital art", type: "Artistic" },
      { text: "Volunteering or attending a community event", type: "Social" },
    ],
  },
  {
    question: "How do you approach debugging code?",
    options: [
      { text: "Systematically test each component", type: "Realistic" },
      { text: "Analyze logs and trace the logic flow", type: "Investigative" },
      { text: "Try unconventional approaches and experiment", type: "Artistic" },
      { text: "Ask peers for help and discuss the issue", type: "Social" },
    ],
  },
  {
    question: "Which type of project excites you most?",
    options: [
      { text: "Building a drone or robot", type: "Realistic" },
      { text: "Creating an ML model to predict outcomes", type: "Investigative" },
      { text: "Designing an interactive mobile app", type: "Artistic" },
      { text: "Building a platform to connect people", type: "Social" },
    ],
  },
  {
    question: "What motivates you to keep going when things get tough?",
    options: [
      { text: "Seeing the final product work perfectly", type: "Realistic" },
      { text: "The thrill of solving the puzzle", type: "Investigative" },
      { text: "The vision of the finished creative piece", type: "Artistic" },
      { text: "Knowing others will benefit from your work", type: "Social" },
    ],
  },
];

export function generateSkillQuestions(skill: string) {
  const questionBank: Record<string, Array<{ q: string; options: string[]; answer: number; difficulty: string }>> = {
    "Python": [
      { q: "What is the output of print(type([]))?", options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"], answer: 0, difficulty: "easy" },
      { q: "Which keyword is used to create a function in Python?", options: ["function", "def", "fun", "create"], answer: 1, difficulty: "easy" },
      { q: "What does len() function do?", options: ["Returns data type", "Returns length", "Sorts data", "Copies data"], answer: 1, difficulty: "easy" },
      { q: "Which is NOT a valid Python data type?", options: ["int", "float", "char", "str"], answer: 2, difficulty: "easy" },
      { q: "How do you start a comment in Python?", options: ["//", "#", "/*", "--"], answer: 1, difficulty: "easy" },
      { q: "What is a decorator in Python?", options: ["A design pattern", "A function modifier using @syntax", "A class type", "An import style"], answer: 1, difficulty: "medium" },
      { q: "What does *args do in a function?", options: ["Named arguments", "Variable positional arguments", "Default arguments", "Keyword arguments"], answer: 1, difficulty: "medium" },
      { q: "Which module is used for regular expressions?", options: ["regex", "re", "match", "pattern"], answer: 1, difficulty: "medium" },
      { q: "What is a list comprehension?", options: ["A way to compress lists", "A concise way to create lists", "A sorting algorithm", "A type of loop"], answer: 1, difficulty: "medium" },
      { q: "What is the GIL in Python?", options: ["Graphics Interface Layer", "Global Interpreter Lock", "General Import Library", "Generic Input Loop"], answer: 1, difficulty: "medium" },
      { q: "What is a metaclass in Python?", options: ["A subclass", "A class of a class", "An abstract class", "A static class"], answer: 1, difficulty: "hard" },
      { q: "What is the difference between __new__ and __init__?", options: ["No difference", "__new__ creates, __init__ initializes", "__init__ creates, __new__ initializes", "Both create instances"], answer: 1, difficulty: "hard" },
      { q: "What is memoization?", options: ["Memory allocation", "Caching function results", "Garbage collection", "Memory mapping"], answer: 1, difficulty: "hard" },
      { q: "What is a context manager?", options: ["A memory manager", "An object managing resources with with-statement", "A package manager", "A thread manager"], answer: 1, difficulty: "hard" },
      { q: "How does Python's garbage collector handle circular references?", options: ["It can't", "Using generational GC", "Using reference counting only", "Manual cleanup required"], answer: 1, difficulty: "hard" },
    ],
    "JavaScript / TypeScript": [
      { q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "both", "none"], answer: 1, difficulty: "easy" },
      { q: "What does === check?", options: ["Value only", "Type only", "Value and type", "Reference"], answer: 2, difficulty: "easy" },
      { q: "How do you write a comment in JavaScript?", options: ["# comment", "// comment", "-- comment", "** comment"], answer: 1, difficulty: "easy" },
      { q: "Which is NOT a JavaScript data type?", options: ["undefined", "boolean", "float", "string"], answer: 2, difficulty: "easy" },
      { q: "What does JSON stand for?", options: ["JavaScript Object Notation", "Java Standard Object Notation", "JavaScript Oriented Notation", "Java Serialized Object Naming"], answer: 0, difficulty: "easy" },
      { q: "What is a closure?", options: ["A loop type", "A function with access to outer scope", "A class method", "An error handler"], answer: 1, difficulty: "medium" },
      { q: "What does async/await do?", options: ["Speeds up code", "Handles promises elegantly", "Creates threads", "Compiles TypeScript"], answer: 1, difficulty: "medium" },
      { q: "What is the event loop?", options: ["A for loop variant", "JS concurrency mechanism", "An HTML element", "A CSS animation"], answer: 1, difficulty: "medium" },
      { q: "In TypeScript, what is an interface?", options: ["A class", "A type contract", "A function", "A module"], answer: 1, difficulty: "medium" },
      { q: "What is destructuring?", options: ["Deleting objects", "Unpacking values from arrays/objects", "Breaking code", "Removing references"], answer: 1, difficulty: "medium" },
      { q: "What are generics in TypeScript?", options: ["Generic functions", "Type parameters for reusable code", "Any type", "Default types"], answer: 1, difficulty: "hard" },
      { q: "Explain the prototype chain.", options: ["Import chain", "Inheritance mechanism", "Error chain", "Promise chain"], answer: 1, difficulty: "hard" },
      { q: "What is a WeakMap?", options: ["A small Map", "Map with weakly held keys", "Map with weak values", "Immutable Map"], answer: 1, difficulty: "hard" },
      { q: "What are conditional types in TypeScript?", options: ["If-else in types", "Types that depend on conditions", "Runtime type checks", "Boolean types"], answer: 1, difficulty: "hard" },
      { q: "What is tree shaking?", options: ["A sorting algorithm", "Dead code elimination", "DOM manipulation", "Memory cleanup"], answer: 1, difficulty: "hard" },
    ],
  };

  // Generate generic questions for skills not in the bank
  const defaultQuestions = Array.from({ length: 15 }, (_, i) => {
    const difficulty = i < 5 ? "easy" : i < 10 ? "medium" : "hard";
    return {
      q: `${skill} ${difficulty} question ${i + 1}: Which of the following best describes a key concept in ${skill}?`,
      options: [
        `Core concept A of ${skill}`,
        `Core concept B of ${skill}`,
        `Core concept C of ${skill}`,
        `Core concept D of ${skill}`,
      ],
      answer: Math.floor(Math.random() * 4),
      difficulty,
    };
  });

  return questionBank[skill] || defaultQuestions;
}

export function getCareerSuggestions(personalityType: string, skills: string[]): string[] {
  const suggestions: Record<string, string[]> = {
    Realistic: ["Embedded Systems Engineer", "DevOps Engineer", "Network Engineer", "Cloud Engineer", "Mobile App Developer"],
    Investigative: ["Data Scientist", "Machine Learning Engineer", "AI Engineer", "Cybersecurity Analyst", "Data Analyst"],
    Artistic: ["UI/UX Designer", "Frontend Developer", "Full Stack Developer", "Mobile App Developer", "Game Developer"],
    Social: ["Product Manager", "Scrum Master", "Technical Writer", "UI/UX Designer", "Full Stack Developer"],
  };

  const base = suggestions[personalityType] || suggestions.Investigative;
  // Mix in skill-based suggestions
  const skillBased: string[] = [];
  skills.forEach(s => {
    Object.entries(ROLE_DETAILS).forEach(([role, details]) => {
      if (details.skills.includes(s) && !base.includes(role) && !skillBased.includes(role)) {
        skillBased.push(role);
      }
    });
  });

  const combined = [...new Set([...base, ...skillBased])];
  return combined.slice(0, 5);
}
