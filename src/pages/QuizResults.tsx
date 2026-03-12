import { useNavigate } from "react-router-dom";
import { ArrowLeft, Award, BookOpen, Briefcase } from "lucide-react";
import { getCareerSuggestions, ROLE_DETAILS } from "@/data/careerData";

const QuizResults = () => {
  const navigate = useNavigate();
  const personality = localStorage.getItem("pfh_personality") || "Investigative";
  const skills: string[] = JSON.parse(localStorage.getItem("pfh_skills") || "[]");
  const proficiencies: Record<string, string> = JSON.parse(localStorage.getItem("pfh_proficiencies") || "{}");
  const suggestions = getCareerSuggestions(personality, skills);

  return (
    <div className="min-h-screen animated-bg px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </button>

        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Results</h1>
          <p className="text-muted-foreground mb-8">
            Personality Type: <span className="gradient-text font-semibold">{personality}</span>
          </p>
        </div>

        {/* Skills & Proficiency */}
        <div className="glass-strong p-6 mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" /> Your Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="px-3 py-1.5 rounded-full text-sm bg-muted/50 border border-glass-border text-foreground">
                {s} · <span className="text-primary">{proficiencies[s]}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Suggested Careers */}
        <h2 className="text-xl font-bold text-foreground mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Recommended Career Paths
        </h2>
        <div className="space-y-4">
          {suggestions.map((role, i) => {
            const details = ROLE_DETAILS[role];
            return (
              <div key={role} className="glass-strong p-6 animate-fade-in" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 shadow-glow">
                    <Briefcase className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground text-lg">{role}</h3>
                    {details && (
                      <>
                        <p className="text-muted-foreground text-sm mt-1">{details.description}</p>
                        <div className="mt-3">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Key Skills</p>
                          <div className="flex flex-wrap gap-1.5">
                            {details.skills.map((s) => (
                              <span key={s} className={`px-2 py-0.5 rounded text-xs ${skills.includes(s) ? "gradient-bg text-primary-foreground" : "bg-muted/50 text-muted-foreground border border-glass-border"}`}>
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="mt-3">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> Certifications
                          </p>
                          <ul className="text-sm text-foreground space-y-0.5">
                            {details.certifications.map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
