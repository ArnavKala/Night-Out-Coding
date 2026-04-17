import { useState, useCallback, useRef } from "react";
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "./utils/constants";
import ApiKeyModal from "./components/ApiKeyModal";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Onboarding from "./components/Onboarding";
import Chat from "./components/Chat";

export default function App() {
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("studypath_api_key") || ""
  );
  const [showModal, setShowModal] = useState(() => !localStorage.getItem("studypath_api_key"));
  const [view, setView] = useState("onboarding"); // "onboarding" | "chat"
  const [messages, setMessages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentRole, setCurrentRole] = useState("");
  const [prefilledRole, setPrefilledRole] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const chatSessionRef = useRef(null);
  const genAIRef = useRef(null);

  // Initialize GenAI instance
  const initGenAI = useCallback((key) => {
    genAIRef.current = new GoogleGenAI({ apiKey: key });
  }, []);

  // Handle API key saved
  const handleKeySaved = useCallback(
    (key) => {
      setApiKey(key);
      initGenAI(key);
      setShowModal(false);
    },
    [initGenAI]
  );

  // Ensure genAI is initialized
  if (apiKey && !genAIRef.current) {
    initGenAI(apiKey);
  }

  // Reset to onboarding
  const resetToOnboarding = useCallback(() => {
    setView("onboarding");
    setMessages([]);
    setCurrentRole("");
    setPrefilledRole("");
    chatSessionRef.current = null;
    setSidebarOpen(false);
  }, []);

  // Start a new chat with role + goals
  const handleGenerate = useCallback(
    async (role, goals) => {
      if (!apiKey) {
        setShowModal(true);
        return;
      }

      setCurrentRole(role);
      setView("chat");

      let userMessage = `My target role is: **${role}**`;
      if (goals.trim()) {
        userMessage += `\n\nMy career goals and current situation:\n${goals.trim()}`;
      }
      userMessage += `\n\nPlease generate a comprehensive, structured learning path for me.`;

      setMessages([{ role: "user", content: userMessage, isMarkdown: false }]);
      setIsGenerating(true);

      try {
        chatSessionRef.current = await genAIRef.current.chats.create({
          model: "gemini-2.5-flash",
          config: { systemInstruction: SYSTEM_PROMPT },
          history: [],
        });

        const response = await chatSessionRef.current.sendMessage({
          message: userMessage,
        });

        const text =
          response.text ||
          "I'm sorry, I couldn't generate a response. Please try again.";

        setMessages((prev) => [
          ...prev,
          { role: "bot", content: text, isMarkdown: true },
        ]);
      } catch (error) {
        console.error("Chat error:", error);
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content: `⚠️ **Error:** ${error.message || "Failed to connect to Gemini AI. Please check your API key and try again."}`,
            isMarkdown: true,
          },
        ]);
      }

      setIsGenerating(false);
    },
    [apiKey]
  );

  // Send follow-up message
  const handleSendMessage = useCallback(
    async (message) => {
      if (!chatSessionRef.current || !message.trim() || isGenerating) return;

      setMessages((prev) => [
        ...prev,
        { role: "user", content: message, isMarkdown: false },
      ]);
      setIsGenerating(true);

      try {
        const response = await chatSessionRef.current.sendMessage({
          message: message,
        });

        const text =
          response.text || "I'm sorry, I couldn't generate a response.";

        setMessages((prev) => [
          ...prev,
          { role: "bot", content: text, isMarkdown: true },
        ]);
      } catch (error) {
        console.error("Follow-up error:", error);
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            content: `⚠️ **Error:** ${error.message || "Something went wrong. Please try again."}`,
            isMarkdown: true,
          },
        ]);
      }

      setIsGenerating(false);
    },
    [isGenerating]
  );

  // Sidebar role click
  const handleRoleClick = useCallback(
    (role) => {
      if (!apiKey) {
        setShowModal(true);
        return;
      }
      resetToOnboarding();
      // Use setTimeout to ensure state reset happens first
      setTimeout(() => setPrefilledRole(role), 0);
      setSidebarOpen(false);
    },
    [apiKey, resetToOnboarding]
  );

  // Reset API key
  const handleResetKey = useCallback(() => {
    localStorage.removeItem("studypath_api_key");
    setApiKey("");
    genAIRef.current = null;
    chatSessionRef.current = null;
    setShowModal(true);
    resetToOnboarding();
  }, [resetToOnboarding]);

  // Clear chat
  const handleClearChat = useCallback(() => {
    if (chatSessionRef.current) {
      chatSessionRef.current = null;
      resetToOnboarding();
    }
  }, [resetToOnboarding]);

  const headerTitle =
    view === "chat" && currentRole ? currentRole : "StudyPath AI";
  const headerSubtitle =
    view === "chat"
      ? "AI-generated learning path"
      : "Select a role to generate your learning path";

  return (
    <>
      {/* Background Glows */}
      <div className="bg-glow bg-glow--purple" />
      <div className="bg-glow bg-glow--blue" />

      {/* API Key Modal */}
      {showModal && <ApiKeyModal onKeySaved={handleKeySaved} />}

      {/* App Shell */}
      <div className="app">
        <Sidebar
          sidebarOpen={sidebarOpen}
          onCloseSidebar={() => setSidebarOpen(false)}
          onNewChat={resetToOnboarding}
          onRoleClick={handleRoleClick}
          onResetKey={handleResetKey}
        />

        <main className="main">
          <Header
            title={headerTitle}
            subtitle={headerSubtitle}
            onNewChat={resetToOnboarding}
            onClearChat={handleClearChat}
            onMenuToggle={() => setSidebarOpen((prev) => !prev)}
          />

          {view === "onboarding" ? (
            <Onboarding
              onGenerate={handleGenerate}
              prefilledRole={prefilledRole}
            />
          ) : (
            <Chat
              messages={messages}
              isGenerating={isGenerating}
              onSendMessage={handleSendMessage}
            />
          )}
        </main>
      </div>
    </>
  );
}
