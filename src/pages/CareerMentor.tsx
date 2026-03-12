import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Bot, User, Sparkles } from "lucide-react";
import { ROLE_DETAILS, CAREER_ROLES } from "@/data/careerData";

interface Message {
  role: "user" | "bot";
  content: string;
}

const INITIAL_MESSAGE = `Hello! 👋 I'm your Career Mentor — here to help you navigate your engineering journey with confidence.

Here's what I can help you with:

• **Explore career paths** — tell me your interests and I'll suggest roles
• **Skill roadmaps** — get step-by-step learning plans
• **Role deep-dives** — understand what any tech role involves
• **Certification advice** — know which certs matter most
• **Interview prep** — tips and strategies to ace your interviews
• **Project ideas** — build portfolio-worthy projects

💡 **Try asking:** "Tell me about Data Scientist" or "How do I prepare for interviews?"`;

const generateResponse = (input: string): string => {
  const lower = input.toLowerCase();
  
  // Find matching role
  const matchedRole = CAREER_ROLES.find(r => lower.includes(r.toLowerCase()));
  if (matchedRole && ROLE_DETAILS[matchedRole]) {
    const d = ROLE_DETAILS[matchedRole];
    return `## ${matchedRole} 🎯\n\n${d.description}\n\n**Core Skills You'll Need:**\n${d.skills.map(s => `• ${s}`).join("\n")}\n\n**Top Certifications:**\n${d.certifications.map(c => `• ${c}`).join("\n")}\n\n**Your Learning Roadmap:**\n1. **Foundation** — Start with ${d.skills[0]} basics through free courses\n2. **Build** — Create 2-3 projects combining ${d.skills.slice(0, 2).join(" & ")}\n3. **Certify** — Earn ${d.certifications[0]}\n4. **Contribute** — Join open-source projects in this domain\n5. **Portfolio** — Showcase 3-5 polished projects\n\n**Starter Project Ideas:**\n• Build a ${matchedRole.toLowerCase()}-focused dashboard with real data\n• Create an automation tool leveraging ${d.skills[0]}\n• Develop a case study project using ${d.skills[1]}\n\n**Communities to Join:**\n• Women Who Code\n• Girls Who Code\n• Tech Ladies\n• LinkedIn groups for ${matchedRole}s\n\n*Want to know more? Ask about interview prep for this role or related certifications!*`;
  }

  if (lower.includes("interview")) {
    return `## Interview Preparation Guide 🎯\n\n**Technical Interview Tips:**\n• Practice 2-3 coding problems daily on LeetCode or HackerRank\n• Focus on data structures: arrays, trees, graphs, hash maps\n• Practice system design — draw architecture diagrams\n• Review time & space complexity analysis\n\n**Behavioral Interview Framework (STAR Method):**\n• **S**ituation — Set the context\n• **T**ask — What was your responsibility?\n• **A**ction — What specific steps did you take?\n• **R**esult — What was the outcome? Use numbers!\n\n**Prepare These Stories:**\n1. A challenging project you completed\n2. A time you resolved a team conflict\n3. How you handled a tight deadline\n4. A failure and what you learned from it\n5. Your proudest technical achievement\n\n**Negotiation Tips:**\n• Research salary ranges on Glassdoor & Levels.fyi\n• Always negotiate — the first offer is rarely the best\n• Know your worth and communicate it confidently\n• Consider total compensation: salary + equity + benefits\n\n**Resources:**\n• Cracking the Coding Interview (book)\n• interviewing.io (mock interviews)\n• Pramp (free peer practice)\n\n*Tell me a specific role and I'll give you targeted interview advice!*`;
  }

  if (lower.includes("certif")) {
    return `## Certification Roadmap 📜\n\n**Cloud & Infrastructure:**\n• AWS Solutions Architect Associate — most in-demand\n• Google Cloud Engineer — great for beginners\n• Azure Administrator — strong in enterprise\n\n**Data & AI:**\n• Google Data Analytics Professional — excellent starter\n• TensorFlow Developer Certificate — for ML engineers\n• IBM Data Science Professional — comprehensive\n• AWS Machine Learning Specialty — advanced\n\n**Security:**\n• CompTIA Security+ — foundational, widely recognized\n• CEH (Certified Ethical Hacker) — for security roles\n• CISSP — senior-level, career-defining\n\n**Development:**\n• Meta Full Stack Developer — modern web skills\n• Oracle Java SE — enterprise development\n• MongoDB Developer — NoSQL expertise\n\n**Pro Tips:**\n• Start with one cert in your target domain\n• Many have free study materials online\n• Some employers reimburse certification costs\n• Certs + projects > certs alone\n\n*Tell me your target role for personalized certification recommendations!*`;
  }

  if (lower.includes("skill") || lower.includes("learn") || lower.includes("start") || lower.includes("begin")) {
    return `## Your Learning Blueprint 🚀\n\n**Step 1: Define Your Direction**\nTake our "Discover Myself" quiz to identify your strengths and interests!\n\n**Step 2: Assess Where You Are**\nUse the "Reality Check" tool to find your skill gaps.\n\n**Step 3: Focus on High-Impact Skills**\nThe 80/20 rule applies — master the 20% of skills that give 80% of results.\n\n**Step 4: Build Real Projects**\nTheory is great, but employers want to see what you've built.\n\n**Step 5: Get Certified**\nValidate your skills with recognized certifications.\n\n**Free Learning Platforms:**\n• **freeCodeCamp** — Full stack web development\n• **Coursera** — University-level courses (audit for free)\n• **edX** — MIT, Harvard courses\n• **Khan Academy** — CS fundamentals\n• **The Odin Project** — Web development\n\n**Practice Platforms:**\n• LeetCode — Coding challenges\n• Kaggle — Data science competitions\n• HackerRank — Skill assessments\n• Frontend Mentor — UI challenges\n\n**YouTube Channels:**\n• Fireship — Quick tech explainers\n• Traversy Media — Web development\n• 3Blue1Brown — Math & ML concepts\n• Tech With Tim — Python & projects\n\n*Ask me about a specific role for a tailored learning path!*`;
  }

  if (lower.includes("project") || lower.includes("portfolio") || lower.includes("build")) {
    return `## Portfolio Project Ideas 💼\n\n**Web Development:**\n• Personal portfolio with blog (Next.js/React)\n• E-commerce store with payment integration\n• Real-time chat application with WebSocket\n\n**Data Science & ML:**\n• Sentiment analysis dashboard for social media\n• Movie recommendation engine\n• Stock price predictor with visualization\n\n**Mobile:**\n• Fitness tracker with health data\n• Recipe app with ingredient recognition\n• Budget management tool\n\n**DevOps & Cloud:**\n• CI/CD pipeline for a sample application\n• Infrastructure-as-code for a multi-tier app\n• Monitoring dashboard with alerts\n\n**Tips for a Strong Portfolio:**\n• Quality over quantity — 3-5 polished projects\n• Include README with tech stack & screenshots\n• Deploy your projects — live demos impress\n• Show progression from simple to complex\n• Write about your process and decisions\n\n*Tell me your target role for more specific project ideas!*`;
  }

  if (lower.includes("resume") || lower.includes("cv")) {
    return `## Resume Tips for Engineers 📝\n\n**Structure:**\n• Name & contact at the top\n• Professional summary (2-3 lines)\n• Skills section with proficiency levels\n• Projects (most important for students!)\n• Experience / Internships\n• Education & certifications\n\n**Pro Tips:**\n• Use action verbs: Built, Designed, Implemented, Optimized\n• Quantify results: "Improved load time by 40%"\n• Tailor for each application\n• Keep it to 1 page for early career\n• Use a clean, ATS-friendly format\n\n**Common Mistakes:**\n• ❌ Listing every technology you've touched\n• ❌ No project descriptions or outcomes\n• ❌ Generic objective statements\n• ❌ Typos and formatting inconsistencies\n\n*Ask me about specific roles for targeted resume advice!*`;
  }

  return `Great question! Here are some things I can help you explore:\n\n• **Mention a career role** (e.g., "Data Scientist", "DevOps Engineer") for a complete guide\n• **Ask about certifications** for curated recommendations\n• **Ask about interviews** for preparation strategies\n• **Ask about skills or learning** for roadmaps and resources\n• **Ask about projects** for portfolio ideas\n• **Ask about resumes** for optimization tips\n\nI'm here to support your engineering career journey! 💪✨\n\n*Try: "What should I learn to become a Cloud Engineer?"*`;
};

const CareerMentor = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([{ role: "bot", content: INITIAL_MESSAGE }]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsTyping(true);
    
    setTimeout(() => {
      const response = generateResponse(userMsg);
      setMessages((prev) => [...prev, { role: "bot", content: response }]);
      setIsTyping(false);
    }, 800);
  };

  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("## ")) return <h3 key={i} className="text-lg font-bold gradient-text mt-2 mb-1">{line.slice(3)}</h3>;
      if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-foreground mt-2">{line.slice(2, -2)}</p>;
      if (line.startsWith("• ")) return <p key={i} className="text-muted-foreground ml-3">• {renderBold(line.slice(2))}</p>;
      if (/^\d+\.\s/.test(line)) return <p key={i} className="text-muted-foreground ml-3">{renderBold(line)}</p>;
      if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) return <p key={i} className="text-sm text-primary/70 italic mt-2">{line.slice(1, -1)}</p>;
      if (line === "") return <br key={i} />;
      return <p key={i} className="text-muted-foreground">{renderBold(line)}</p>;
    });
  };

  const renderBold = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) =>
      part.startsWith("**") ? <strong key={i} className="text-foreground">{part.slice(2, -2)}</strong> : part
    );
  };

  const quickPrompts = [
    "Tell me about Data Scientist",
    "How to prepare for interviews?",
    "What certifications should I get?",
    "Suggest portfolio projects",
  ];

  return (
    <div className="min-h-screen animated-bg flex flex-col">
      {/* Header */}
      <div className="glass-strong rounded-none border-x-0 border-t-0 p-4 flex items-center gap-3">
        <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center shadow-glow">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h2 className="font-bold text-foreground text-sm">Career Mentor</h2>
          <p className="text-xs text-muted-foreground">AI-powered guidance</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""} animate-fade-in`}>
            {msg.role === "bot" && (
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0 shadow-glow">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div className={`max-w-lg rounded-2xl p-4 ${
              msg.role === "user" ? "gradient-bg text-primary-foreground" : "glass"
            }`}>
              {msg.role === "user" ? <p>{msg.content}</p> : renderContent(msg.content)}
            </div>
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-foreground" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0 shadow-glow">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="glass rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2 justify-center">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => { setInput(prompt); }}
              className="px-3 py-1.5 rounded-full text-xs border border-glass-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="glass-strong rounded-none border-x-0 border-b-0 p-4">
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2 max-w-3xl mx-auto"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about careers, skills, certifications..."
            className="flex-1 px-4 py-3 rounded-xl bg-muted/50 border border-glass-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
          />
          <button type="submit" className="gradient-btn px-4 py-3">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default CareerMentor;
