import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Bot, User } from "lucide-react";
import { ROLE_DETAILS, CAREER_ROLES } from "@/data/careerData";

interface Message {
  role: "user" | "bot";
  content: string;
}

const INITIAL_MESSAGE = `Hello! 👋 I'm your AI Career Mentor. I can help you with:

• **Career path suggestions** based on your skills
• **Skill recommendations** for specific roles
• **Job role explanations** and what they involve
• **Certification guidance** to boost your profile
• **Interview preparation** tips

What would you like to explore today?`;

const generateResponse = (input: string): string => {
  const lower = input.toLowerCase();
  
  // Find matching role
  const matchedRole = CAREER_ROLES.find(r => lower.includes(r.toLowerCase()));
  if (matchedRole && ROLE_DETAILS[matchedRole]) {
    const d = ROLE_DETAILS[matchedRole];
    return `## ${matchedRole}\n\n${d.description}\n\n**Key Skills Required:**\n${d.skills.map(s => `• ${s}`).join("\n")}\n\n**Recommended Certifications:**\n${d.certifications.map(c => `• ${c}`).join("\n")}\n\n**Step-by-Step Learning Roadmap:**\n1. Master the fundamentals of ${d.skills[0]}\n2. Build projects combining ${d.skills.slice(0, 2).join(" and ")}\n3. Get certified: ${d.certifications[0]}\n4. Contribute to open-source projects\n5. Build a portfolio showcasing 3-5 projects\n\n**Mini-Project Ideas:**\n• Build a ${matchedRole.toLowerCase()}-related dashboard\n• Create an automation tool using ${d.skills[0]}\n• Develop a portfolio project demonstrating ${d.skills[1]}\n\n*[API_CALL: getCourses(role="${matchedRole}", level="beginner")]*\n*[API_CALL: getCertifications(role="${matchedRole}")]*`;
  }

  if (lower.includes("interview")) {
    return `## Interview Preparation Tips 🎯\n\n**Technical Interviews:**\n• Practice coding problems daily on LeetCode/HackerRank\n• Review data structures & algorithms fundamentals\n• Prepare system design concepts\n\n**Behavioral Interviews:**\n• Use the STAR method (Situation, Task, Action, Result)\n• Prepare 5-6 stories about your projects and challenges\n• Research the company thoroughly\n\n**Tips for Women in Tech:**\n• Join communities like Women Who Code, Girls Who Code\n• Find a mentor in your target role\n• Negotiate your salary — know your worth!\n\nWould you like role-specific interview tips? Just mention the role!`;
  }

  if (lower.includes("certif")) {
    return `## Top Certifications for Engineers 📜\n\n**Cloud:**\n• AWS Solutions Architect\n• Google Cloud Engineer\n• Azure Administrator\n\n**Data & AI:**\n• Google Data Analytics\n• TensorFlow Developer\n• IBM Data Science Professional\n\n**Security:**\n• CompTIA Security+\n• CEH (Certified Ethical Hacker)\n\n**Development:**\n• Meta Full Stack Certificate\n• Oracle Java SE\n\nTell me your target role, and I'll give you personalized certification recommendations!`;
  }

  if (lower.includes("skill") || lower.includes("learn")) {
    return `## Skill Development Guide 🚀\n\nHere's how to approach learning effectively:\n\n1. **Identify your target role** — what do you want to become?\n2. **Assess your current skills** — try our Reality Check tool!\n3. **Focus on high-impact skills** — the 20% that gives 80% results\n4. **Build projects** — practical experience beats theory\n5. **Get certified** — validate your skills officially\n\n**Free Learning Resources:**\n• freeCodeCamp, Coursera, edX\n• YouTube channels: Traversy Media, Fireship\n• Practice: LeetCode, Kaggle, HackerRank\n\nTell me a specific role, and I'll create a personalized learning path for you!`;
  }

  return `Great question! Here's what I'd suggest:\n\n• Try mentioning a **specific career role** (like "Data Scientist" or "DevOps Engineer") for detailed guidance\n• Ask about **certifications** for recommendations\n• Ask about **interview tips** for preparation guidance\n• Ask about **skills** for learning resources\n\nI'm here to help you navigate your engineering career path! 💪`;
};

const CareerMentor = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([{ role: "bot", content: INITIAL_MESSAGE }]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    
    setTimeout(() => {
      const response = generateResponse(userMsg);
      setMessages((prev) => [...prev, { role: "bot", content: response }]);
    }, 600);
  };

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("## ")) return <h3 key={i} className="text-lg font-bold gradient-text mt-2 mb-1">{line.slice(3)}</h3>;
      if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-foreground mt-2">{line.slice(2, -2)}</p>;
      if (line.startsWith("• ")) return <p key={i} className="text-muted-foreground ml-3">• {renderBold(line.slice(2))}</p>;
      if (/^\d+\.\s/.test(line)) return <p key={i} className="text-muted-foreground ml-3">{renderBold(line)}</p>;
      if (line.startsWith("*[API")) return <p key={i} className="text-xs text-primary/40 italic mt-1">{line}</p>;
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

  return (
    <div className="min-h-screen animated-bg flex flex-col">
      {/* Header */}
      <div className="glass-strong rounded-none border-x-0 border-t-0 p-4 flex items-center gap-3">
        <button onClick={() => navigate("/dashboard")} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center shadow-glow">
          <Bot className="w-5 h-5 text-primary-foreground" />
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
        <div ref={bottomRef} />
      </div>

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
