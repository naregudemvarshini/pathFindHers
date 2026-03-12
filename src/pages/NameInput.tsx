import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const NameInput = () => {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    localStorage.setItem("pfh_name", name.trim());
    setGreeting(`Hi ${name.trim()}! Let's start your journey.`);
    setTimeout(() => navigate("/dashboard"), 1500);
  };

  return (
    <div className="min-h-screen animated-bg flex items-center justify-center px-4">
      <div className="glass-strong p-10 max-w-md w-full animate-fade-in-scale text-center">
        <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-glow">
          <Sparkles className="w-6 h-6 text-primary-foreground" />
        </div>

        {greeting ? (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold gradient-text mb-2">{greeting}</h2>
            <p className="text-muted-foreground">Redirecting to your dashboard...</p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-foreground mb-2">Welcome!</h2>
            <p className="text-muted-foreground mb-8">Tell us your name to begin</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-5 py-3 rounded-xl bg-muted/50 border border-glass-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                autoFocus
              />
              <button type="submit" className="gradient-btn w-full inline-flex items-center justify-center gap-2">
                Enter <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default NameInput;
