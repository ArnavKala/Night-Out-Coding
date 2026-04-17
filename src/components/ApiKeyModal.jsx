import { useState } from "react";
import { GoogleGenAI } from "@google/genai";

export default function ApiKeyModal({ onKeySaved }) {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    const trimmed = key.trim();
    if (!trimmed) {
      setError("Please enter your API key.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const tempAI = new GoogleGenAI({ apiKey: trimmed });
      const response = await tempAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Say OK",
      });
      if (response && response.text) {
        localStorage.setItem("studypath_api_key", trimmed);
        onKeySaved(trimmed);
      } else {
        setError("Invalid API key. Please check and try again.");
      }
    } catch {
      setError("Invalid API key. Please check and try again.");
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal__icon">🔑</div>
        <h2 className="modal__title">Connect to Gemini AI</h2>
        <p className="modal__desc">
          Enter your Google Gemini API key to power the AI chatbot. Get a free
          key from{" "}
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="modal__link"
          >
            Google AI Studio →
          </a>
        </p>
        <div style={{ marginBottom: "16px" }}>
          <input
            type="password"
            className="modal__input"
            placeholder="Paste your API key here..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
          />
          <p className="modal__error">{error}</p>
        </div>
        <button
          className="btn btn--primary btn--full"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "Validating..." : "Save & Continue"}
        </button>
      </div>
    </div>
  );
}
