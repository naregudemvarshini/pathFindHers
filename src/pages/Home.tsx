import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen animated-bg flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 text-center max-w-3xl animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center shadow-glow">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold gradient-text">PathFindHers</h2>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 leading-tight">
          Discover Your <span className="gradient-text">Engineering Path</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
          AI-powered career guidance for engineers — empowering women to succeed
        </p>

        <p className="text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
          A structured, step-by-step roadmap to help you identify your inner strengths, 
          acquire the right skills, and embark on a fulfilling career journey without confusion.
        </p>

        <button
          onClick={() => navigate("/start")}
          className="gradient-btn inline-flex items-center gap-2 text-lg"
        >
          Start My Path
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Home;
