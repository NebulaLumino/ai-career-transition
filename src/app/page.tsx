"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return createDeepSeek({
    apiKey: "sk-48987c1a1dc246ecb1b52a01647e8b16",
  });
}

export default function CareerTransitionPage() {
  const [form, setForm] = useState({
    careerSituation: "",
    yearsExperience: "",
    skillsInventory: "",
    nextChapter: "",
    financialSituation: "",
    riskTolerance: "",
    timelineUrgency: "",
    nonNegotiables: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const { text } = await generateText({
        model: getDeepSeekClient()("deepseek-chat"),
        system: `You are an expert career counselor, career coach, and organizational psychologist specializing in career transitions and reinvention. You help people navigate job changes, layoffs, burnouts, and identity shifts with both practical strategies and emotional intelligence. Draw from career construction theory, narrative career counseling, transferrable skills analysis, and financial planning for career transitions. Be warm, practical, and honest. Format output with clear markdown headers and structured sections.`,
        prompt: `Generate a comprehensive career transition and reinvention plan based on the following information:

**Current Career Situation:** ${form.careerSituation || "Not specified"}
**Years of Experience & Field:** ${form.yearsExperience || "Not specified"}
**Skills Inventory (what you're good at):** ${form.skillsInventory || "Not specified"}
**What You Want from the Next Chapter:** ${form.nextChapter || "Not specified"}
**Financial Situation (runway, needs):** ${form.financialSituation || "Not specified"}
**Risk Tolerance:** ${form.riskTolerance || "Not specified"}
**Timeline Urgency:** ${form.timelineUrgency || "Not specified"}
**Non-Negotiables (must haves / deal breakers):** ${form.nonNegotiables || "Not specified"}

Please generate a complete career transition package including:

# Career Transition & Reinvention Plan

## 1. Skills Transferability Analysis
Which skills are highly transferable, moderately transferable, and need development? What does this open up?

## 2. Career Options Map
- Related options (same field, similar role)
- Stretch options (new territory but leveraging existing strengths)
- Leap options (major pivot with a plan)

## 3. Financial Runway Analysis
How long can you sustain a transition? What is the financial minimum needed? How to extend runway during transition.

## 4. 12-Month Transition Timeline
Month-by-month milestones from current state to landing the next opportunity.

## 5. Identity Narrative ("The Story of My Career Transition")
A narrative that reframes the transition positively for interviews, LinkedIn, and personal confidence.

## 6. Networking Target List
Who to reach out to, what to say, and how to build a transition network.

## 7. Bridge Role Recommendations
What you can do in the interim — roles that maintain income while building toward the goal.

## 8. Application Strategy
How to position your resume, LinkedIn, and applications for career changers.

## 9. Interview Narrative for Career Changers
How to answer "why are you changing careers?" and "what experience do you have?"

## 10. Contingency and Fallback Plans
If plan A doesn't work — what are the fallbacks? When to pivot the plan vs. persist.
`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <header className="border-b border-purple-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-300">
            🚀 Career Transition & Reinvention Planning Generator
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Generate a structured plan for your career change or reinvention
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Career Situation *
              </label>
              <select
                name="careerSituation"
                value={form.careerSituation}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select situation</option>
                <option value="employed looking">Employed but looking for change</option>
                <option value="laid off">Laid off / Restructured</option>
                <option value="burned out">Burned out, need a break first</option>
                <option value="ready for new chapter">Ready for something new</option>
                <option value="entrepreneurial pivot">Considering entrepreneurship</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Years of Experience & Field *
              </label>
              <input
                type="text"
                name="yearsExperience"
                value={form.yearsExperience}
                onChange={handleChange}
                required
                placeholder="e.g., 10 years in marketing, 5 years in engineering"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Skills Inventory (what you're good at) *
              </label>
              <textarea
                name="skillsInventory"
                value={form.skillsInventory}
                onChange={handleChange}
                required
                rows={3}
                placeholder="List your technical skills, soft skills, and any unique strengths..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                What You Want from the Next Chapter *
              </label>
              <textarea
                name="nextChapter"
                value={form.nextChapter}
                onChange={handleChange}
                required
                rows={3}
                placeholder="What kind of work, environment, impact, income, schedule, growth are you looking for?"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Financial Situation (runway, needs) *
              </label>
              <textarea
                name="financialSituation"
                value={form.financialSituation}
                onChange={handleChange}
                required
                rows={2}
                placeholder="Savings runway, monthly needs, any constraints..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Risk Tolerance *
              </label>
              <select
                name="riskTolerance"
                value={form.riskTolerance}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select risk tolerance</option>
                <option value="low">Low — need stability and steady income</option>
                <option value="moderate">Moderate — can handle some uncertainty</option>
                <option value="high">High — comfortable with significant uncertainty</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Timeline Urgency *
              </label>
              <select
                name="timelineUrgency"
                value={form.timelineUrgency}
                onChange={handleChange}
                required
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select urgency</option>
                <option value="flexible">Flexible — no urgent deadline</option>
                <option value="3 months">Need to transition within 3 months</option>
                <option value="6 months">Need to transition within 6 months</option>
                <option value="1 year">Planning for 1 year from now</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Non-Negotiables
              </label>
              <textarea
                name="nonNegotiables"
                value={form.nonNegotiables}
                onChange={handleChange}
                rows={2}
                placeholder="Must haves and deal breakers in your next role..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {loading ? "Generating Your Career Transition Plan..." : "Generate Career Transition Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">Your Career Transition Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
