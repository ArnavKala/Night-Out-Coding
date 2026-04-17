import { useState } from "react";
import { ROLES } from "../utils/constants";

export default function Onboarding({ onGenerate, prefilledRole }) {
  const [role, setRole] = useState(prefilledRole || "");
  const [goals, setGoals] = useState("");

  // Sync prefilled role when it changes
  if (prefilledRole && prefilledRole !== role) {
    setRole(prefilledRole);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role) return;
    onGenerate(role, goals);
  };

  return (
    <section className="onboarding">
      <div className="onboarding__card">
        <div className="onboarding__hero">
          <span className="onboarding__emoji">🚀</span>
          <h1>Build Your Learning Path</h1>
          <p>
            Select your target role and share your career goals. Our AI mentor
            will create a personalized, structured study plan just for you.
          </p>
        </div>

        <form className="onboarding__form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="roleSelect">
              Target Role / Domain
            </label>
            <select
              id="roleSelect"
              className="form-select"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="" disabled>
                Choose your role...
              </option>
              {ROLES.map((group) => (
                <optgroup key={group.group} label={group.group}>
                  {group.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="goalsInput">
              Your Career Goals{" "}
              <span>(optional but recommended)</span>
            </label>
            <textarea
              id="goalsInput"
              className="form-textarea"
              placeholder="e.g., I want to become a senior frontend developer at a top tech company within 2 years. I currently know basic HTML/CSS and some JavaScript..."
              rows={4}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
            />
            <p className="form-hint">
              Tip: The more specific your goals, the more tailored your learning
              path will be.
            </p>
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            ✨ Generate My Learning Path
          </button>
        </form>
      </div>
    </section>
  );
}
