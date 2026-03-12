import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CAREER_ROLES, SKILLS_LIST, generateSkillQuestions } from "@/data/careerData";

type Phase = "selectRole" | "selectSkills" | "quiz" | "done";

const RealityCheck = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("selectRole");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [currentSkillIdx, setCurrentSkillIdx] = useState(0);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [currentSkillScore, setCurrentSkillScore] = useState(0);

  const questions = selectedSkills.length > 0 ? generateSkillQuestions(selectedSkills[currentSkillIdx]) : [];

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : prev.length < 15 ? [...prev, skill] : prev
    );
  };

  const handleAnswer = (idx: number) => {
    const correct = questions[currentQIdx].answer === idx;
    const newScore = currentSkillScore + (correct ? 1 : 0);

    if (currentQIdx < questions.length - 1) {
      setCurrentSkillScore(newScore);
      setCurrentQIdx(currentQIdx + 1);
    } else {
      const finalScore = newScore;
      const skill = selectedSkills[currentSkillIdx];
      setScores((prev) => ({ ...prev, [skill]: finalScore }));

      if (currentSkillIdx < selectedSkills.length - 1) {
        setCurrentSkillIdx(currentSkillIdx + 1);
        setCurrentQIdx(0);
        setCurrentSkillScore(0);
      } else {
        // Save results
        const allScores = { ...scores, [skill]: finalScore };
        localStorage.setItem("pfh_gap_role", selectedRole);
        localStorage.setItem("pfh_gap_skills", JSON.stringify(selectedSkills));
        localStorage.setItem("pfh_gap_scores", JSON.stringify(allScores));
        setPhase("done");
        navigate("/reality-check/results");
      }
    }
  };

  return (
    <div className="min-h-screen animated-bg flex items-center justify-center px-4 py-8">
      <div className="glass-strong p-8 max-w-2xl w-full animate-fade-in-scale">
        <button
          onClick={() => {
            if (phase === "selectRole") navigate("/dashboard");
            else if (phase === "selectSkills") setPhase("selectRole");
            else if (phase === "quiz") {
              if (currentQIdx > 0) setCurrentQIdx(currentQIdx - 1);
              else if (currentSkillIdx > 0) {
                setCurrentSkillIdx(currentSkillIdx - 1);
                setCurrentQIdx(14);
              } else setPhase("selectSkills");
            }
          }}
          className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Select Role */}
        {phase === "selectRole" && (
          <div className="animate-fade-in">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Step 1</span>
            <h2 className="text-xl font-bold text-foreground mt-2 mb-2">Select Your Target Career</h2>
            <p className="text-muted-foreground text-sm mb-6">Choose the role you aspire to</p>
            <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-2">
              {CAREER_ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`p-3 rounded-xl text-sm text-left border transition-all ${
                    selectedRole === role
                      ? "gradient-bg text-primary-foreground border-transparent shadow-glow"
                      : "bg-muted/30 text-foreground border-glass-border hover:border-primary/50"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <button
              onClick={() => selectedRole && setPhase("selectSkills")}
              disabled={!selectedRole}
              className="gradient-btn mt-6 inline-flex items-center gap-2 disabled:opacity-50"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Select Skills */}
        {phase === "selectSkills" && (
          <div className="animate-fade-in">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Step 2</span>
            <h2 className="text-xl font-bold text-foreground mt-2 mb-2">Select Skills to Assess</h2>
            <p className="text-muted-foreground text-sm mb-6">Choose up to 15 skills (select at least 1)</p>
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
              onClick={() => { if (selectedSkills.length >= 1) { setPhase("quiz"); setCurrentSkillIdx(0); setCurrentQIdx(0); setCurrentSkillScore(0); } }}
              disabled={selectedSkills.length < 1}
              className="gradient-btn inline-flex items-center gap-2 disabled:opacity-50"
            >
              Start Assessment <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Quiz */}
        {phase === "quiz" && questions.length > 0 && (
          <div key={`${currentSkillIdx}-${currentQIdx}`} className="animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                {selectedSkills[currentSkillIdx]}
              </span>
              <span className="text-xs text-muted-foreground">
                Skill {currentSkillIdx + 1}/{selectedSkills.length} · Q{currentQIdx + 1}/{questions.length}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-muted mb-2">
              <div
                className="h-full rounded-full gradient-bg transition-all duration-500"
                style={{ width: `${((currentSkillIdx * questions.length + currentQIdx + 1) / (selectedSkills.length * questions.length)) * 100}%` }}
              />
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full mb-4 inline-block ${
              questions[currentQIdx].difficulty === "easy" ? "bg-green-500/20 text-green-300" :
              questions[currentQIdx].difficulty === "medium" ? "bg-yellow-500/20 text-yellow-300" :
              "bg-red-500/20 text-red-300"
            }`}>
              {questions[currentQIdx].difficulty}
            </span>
            <h2 className="text-lg font-bold text-foreground mb-6 mt-2">{questions[currentQIdx].q}</h2>
            <div className="space-y-3">
              {questions[currentQIdx].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full text-left p-4 rounded-xl bg-muted/30 border border-glass-border hover:border-primary/50 hover:bg-muted/50 transition-all text-foreground text-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RealityCheck;
