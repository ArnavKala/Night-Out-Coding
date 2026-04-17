import { useState, useRef } from "react";
import { parseMarkdown } from "../utils/markdown";

function Message({ role, content, isMarkdown }) {
  return (
    <div className={`message message--${role}`}>
      <div className="message__avatar">{role === "user" ? "👤" : "🎯"}</div>
      <div
        className="message__bubble"
        {...(isMarkdown
          ? { dangerouslySetInnerHTML: { __html: parseMarkdown(content) } }
          : { children: content })}
      />
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="message message--bot">
      <div className="message__avatar">🎯</div>
      <div className="message__bubble">
        <div className="typing-indicator">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export default function Chat({ messages, isGenerating, onSendMessage }) {
  const [input, setInput] = useState("");
  const textareaRef = useRef(null);

  const handleSend = () => {
    const msg = input.trim();
    if (!msg || isGenerating) return;
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    onSendMessage(msg);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  return (
    <section className="chat">
      <div className="chat__messages">
        {messages.map((msg, i) => (
          <Message
            key={i}
            role={msg.role}
            content={msg.content}
            isMarkdown={msg.isMarkdown}
          />
        ))}
        {isGenerating && <TypingIndicator />}
      </div>

      <div className="chat__input-area">
        <div className="chat__input-wrapper">
          <textarea
            ref={textareaRef}
            className="chat__input"
            placeholder="Ask a follow-up question about your learning path..."
            rows={1}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
          />
          <button
            className="chat__send-btn"
            title="Send Message"
            onClick={handleSend}
            disabled={isGenerating}
          >
            ➤
          </button>
        </div>
        <p className="chat__disclaimer">
          Powered by Google Gemini AI. Responses may not always be accurate.
        </p>
      </div>
    </section>
  );
}
