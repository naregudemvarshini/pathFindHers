import { useNavigate } from "react-router-dom";
import { Sparkles, Search, MessageCircle, Compass } from "lucide-react";

const cards = [
  {
    title: "Discover Myself",
    description: "Discover your strengths, interests, and technical capabilities through personality and skills assessment.",
    icon: Compass,
    path: "/discover",
    gradient: "from-[hsl(280,80%,55%)] to-[hsl(310,75%,55%)]",
  },
  {
    title: "Reality Check",
    description: "Evaluate your technical skills and identify gaps required for your dream job.",
    icon: Search,
    path: "/reality-check",
    gradient: "from-[hsl(310,75%,55%)] to-[hsl(340,80%,60%)]",
  },
  {
    title: "Career Mentor",
    description: "Get personalized career advice, learning paths, and certifications from an AI mentor.",
    icon: MessageCircle,
    path: "/mentor",
    gradient: "from-[hsl(260,70%,55%)] to-[hsl(280,80%,55%)]",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem("pfh_name") || "Explorer";

  return (
    <div className="min-h-screen animated-bg px-4 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-2 animate-fade-in">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold gradient-text text-lg">PathFindHers</span>
        </div>

        <div className="mb-12 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back, <span className="gradient-text">{name}</span>!
          </h1>
          <p className="text-muted-foreground">Choose your next step on the journey.</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <button
              key={card.title}
              onClick={() => navigate(card.path)}
              className="glass-strong p-8 text-left group hover:scale-[1.03] transition-all duration-300 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-5 shadow-glow group-hover:shadow-glow-lg transition-shadow`}>
                <card.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{card.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{card.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
