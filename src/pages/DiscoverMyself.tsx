import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PERSONALITY_QUESTIONS, SKILLS_LIST } from "@/data/careerData";

type Phase = "personality" | "skills" | "proficiency";

const DiscoverMyself = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("personality");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [proficiencies, setProficiencies] = useState<Record<string, string>>({});
  const [profIdx, setProfIdx] = useState(0);

  const handlePersonalityAnswer = (type: string) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);
    if (qIndex < PERSONALITY_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setPhase("skills");
    }
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : prev.length < 8 ? [...prev, skill] : prev
    );
  };

  const handleProficiency = (level: string) => {
    const skill = selectedSkills[profIdx];
    setProficiencies((prev) => ({ ...prev, [skill]: level }));
    if (profIdx < selectedSkills.length - 1) {
      setProfIdx(profIdx + 1);
    } else {
      // Save and navigate to results
      const typeCounts: Record<string, number> = {};
      answers.forEach((t) => { typeCounts[t] = (typeCounts[t] || 0) + 1; });
      const topType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Investigative";
      
      localStorage.setItem("pfh_personality", topType);
      localStorage.setItem("pfh_skills", JSON.stringify(selectedSkills));
      localStorage.setItem("pfh_proficiencies", JSON.stringify(proficiencies));
      navigate("/discover/results");
    }
  };

  const goBack = () => {
    if (phase === "personality" && qIndex > 0) setQIndex(qIndex - 1);
    if (phase === "personality" && qIndex === 0) navigate("/dashboard");
    if (phase === "skills") setPhase("personality");
    if (phase === "proficiency" && profIdx > 0) setProfIdx(profIdx - 1);
    if (phase === "proficiency" && profIdx === 0) setPhase("skills");
  };

  return (
    <div className="min-h-screen animated-bg flex items-center justify-center px-4 py-8">
      <div className="glass-strong p-8 max-w-2xl w-full animate-fade-in-scale">
        {/* Back button */}
        <button onClick={goBack} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Personality Phase */}
        {phase === "personality" && (
          <div key={qIndex} className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Personality Quiz</span>
              <span className="text-xs text-muted-foreground">{qIndex + 1} / {PERSONALITY_QUESTIONS.length}</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-muted mb-8">
              <div className="h-full rounded-full gradient-bg transition-all duration-500" style={{ width: `${((qIndex + 1) / PERSONALITY_QUESTIONS.length) * 100}%` }} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-6">{PERSONALITY_QUESTIONS[qIndex].question}</h2>
            <div className="space-y-3">
              {PERSONALITY_QUESTIONS[qIndex].options.map((opt) => (
                <button
                  key={opt.text}
                  onClick={() => handlePersonalityAnswer(opt.type)}
                  className="w-full text-left p-4 rounded-xl bg-muted/30 border border-glass-border hover:border-primary/50 hover:bg-muted/50 transition-all text-foreground"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Skills Selection Phase */}
        {phase === "skills" && (
          <div className="animate-fade-in">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Skills Selection</span>
            <h2 className="text-xl font-bold text-foreground mt-2 mb-2">Select your skills</h2>
            <p className="text-muted-foreground text-sm mb-6">Choose 7–8 skills you're familiar with</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {SKILLS_LIST.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className={`px-4 py-2 rounded-full text-sm border transition-all ${
                    selectedSkills.includes(skill)
                      ? "gradient-bg text-primary-foreground border-transparent shadow-glow"
                      : "bg-muted/30 text-foreground border-glass-border hover:border-primary/50"
                  }`}
                >
                  {selectedSkills.includes(skill) && <Check className="w-3 h-3 inline mr-1" />}
                  {skill}
                </button>
              ))}
            </div>
            <button
              onClick={() => selectedSkills.length >= 1 && setPhase("proficiency")}
              disabled={selectedSkills.length < 1}
              className="gradient-btn inline-flex items-center gap-2 disabled:opacity-50"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Proficiency Phase */}
        {phase === "proficiency" && (
          <div key={profIdx} className="animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Proficiency</span>
              <span className="text-xs text-muted-foreground">{profIdx + 1} / {selectedSkills.length}</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-muted mb-8">
              <div className="h-full rounded-full gradient-bg transition-all duration-500" style={{ width: `${((profIdx + 1) / selectedSkills.length) * 100}%` }} />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">
              How proficient are you in <span className="gradient-text">{selectedSkills[profIdx]}</span>?
            </h2>
            <div className="space-y-3 mt-6">
              {["Beginner", "Intermediate", "Advanced"].map((level) => (
                <button
                  key={level}
                  onClick={() => handleProficiency(level)}
                  className="w-full text-left p-4 rounded-xl bg-muted/30 border border-glass-border hover:border-primary/50 hover:bg-muted/50 transition-all text-foreground"
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscoverMyself;
