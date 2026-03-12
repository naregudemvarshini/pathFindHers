import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, AlertTriangle } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ROLE_DETAILS } from "@/data/careerData";

const COLORS = ["hsl(280,80%,65%)", "hsl(310,75%,55%)", "hsl(340,80%,60%)", "hsl(260,70%,55%)"];

const getLevel = (score: number, total: number) => {
  const pct = score / total;
  if (pct >= 0.7) return "Advanced";
  if (pct >= 0.4) return "Intermediate";
  return "Beginner";
};

const levelToNum = (l: string) => (l === "Advanced" ? 3 : l === "Intermediate" ? 2 : 1);

const SkillGapResults = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("pfh_gap_role") || "";
  const skills: string[] = JSON.parse(localStorage.getItem("pfh_gap_skills") || "[]");
  const scores: Record<string, number> = JSON.parse(localStorage.getItem("pfh_gap_scores") || "{}");
  const roleDetails = ROLE_DETAILS[role];
  const requiredSkills = roleDetails?.skills || [];

  const skillLevels = skills.map((s) => ({
    skill: s,
    score: scores[s] || 0,
    level: getLevel(scores[s] || 0, 15),
    required: requiredSkills.includes(s),
  }));

  const levelCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
  skillLevels.forEach((s) => { levelCounts[s.level as keyof typeof levelCounts]++; });
  const pieData = Object.entries(levelCounts).filter(([, v]) => v > 0).map(([name, value]) => ({ name, value }));

  const gapData = skillLevels.map((s) => ({
    skill: s.skill.length > 12 ? s.skill.slice(0, 12) + "…" : s.skill,
    "Your Level": levelToNum(s.level),
    "Required Level": s.required ? 3 : 2,
  }));

  const missingSkills = requiredSkills.filter((s) => !skills.includes(s));
  const weakSkills = skillLevels.filter((s) => s.required && s.level === "Beginner");

  return (
    <div className="min-h-screen animated-bg px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Dashboard
        </button>

        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Skill Gap Analysis</h1>
          <p className="text-muted-foreground mb-8">Target Role: <span className="gradient-text font-semibold">{role}</span></p>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass-strong p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h3 className="font-bold text-foreground mb-4">Skill Level Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(280,40%,12%)", border: "1px solid hsl(280,40%,30%)", borderRadius: "12px", color: "hsl(300,20%,95%)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-strong p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-bold text-foreground mb-4">Skill Gap Comparison</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={gapData} layout="vertical">
                <XAxis type="number" domain={[0, 3]} ticks={[1, 2, 3]} tickFormatter={(v) => ["", "Beginner", "Intermediate", "Advanced"][v]} tick={{ fill: "hsl(280,15%,60%)", fontSize: 11 }} />
                <YAxis type="category" dataKey="skill" width={100} tick={{ fill: "hsl(300,20%,95%)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "hsl(280,40%,12%)", border: "1px solid hsl(280,40%,30%)", borderRadius: "12px", color: "hsl(300,20%,95%)" }} />
                <Bar dataKey="Your Level" fill="hsl(280,80%,65%)" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Required Level" fill="hsl(340,80%,60%)" radius={[0, 4, 4, 0]} opacity={0.4} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Table */}
        <div className="glass-strong p-6 mb-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h3 className="font-bold text-foreground mb-4">Detailed Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">Skill</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Your Level</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Required</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Gap</th>
                </tr>
              </thead>
              <tbody>
                {skillLevels.map((s) => {
                  const reqLevel = s.required ? "Advanced" : "Intermediate";
                  const gap = Math.max(0, levelToNum(reqLevel) - levelToNum(s.level));
                  return (
                    <tr key={s.skill} className="border-b border-glass-border/50">
                      <td className="py-2 text-foreground">{s.skill}</td>
                      <td className="py-2"><span className={`px-2 py-0.5 rounded text-xs ${s.level === "Advanced" ? "bg-green-500/20 text-green-300" : s.level === "Intermediate" ? "bg-yellow-500/20 text-yellow-300" : "bg-red-500/20 text-red-300"}`}>{s.level}</span></td>
                      <td className="py-2 text-foreground">{reqLevel}</td>
                      <td className="py-2">{gap > 0 ? <span className="text-red-400">↑ {gap} level{gap > 1 ? "s" : ""}</span> : <span className="text-green-400">✓ Met</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Insights */}
        <div className="glass-strong p-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Actionable Insights
          </h3>
          {missingSkills.length > 0 && (
            <div className="mb-4">
              <p className="text-foreground font-medium flex items-center gap-1 mb-1">
                <AlertTriangle className="w-4 h-4 text-yellow-400" /> Missing Skills for {role}
              </p>
              <div className="flex flex-wrap gap-2">
                {missingSkills.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-full text-xs bg-red-500/20 text-red-300 border border-red-500/30">{s}</span>
                ))}
              </div>
            </div>
          )}
          {weakSkills.length > 0 && (
            <div className="mb-4">
              <p className="text-foreground font-medium mb-1">🔧 Focus on improving:</p>
              <ul className="text-muted-foreground text-sm space-y-1">
                {weakSkills.map((s) => <li key={s.skill}>• {s.skill} — currently at Beginner level</li>)}
              </ul>
            </div>
          )}
          <div>
            <p className="text-foreground font-medium mb-1">📚 Recommended next steps:</p>
            <ul className="text-muted-foreground text-sm space-y-1">
              <li>• Enroll in focused bootcamps for your weak areas</li>
              <li>• Practice on platforms like LeetCode, HackerRank, or Kaggle</li>
              <li>• Build 2-3 mini-projects combining your strongest skills</li>
              <li>• Pursue relevant certifications for {role}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGapResults;
