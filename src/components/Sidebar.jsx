import { SIDEBAR_ROLES } from "../utils/constants";

export default function Sidebar({
  onNewChat,
  onRoleClick,
  onResetKey,
  sidebarOpen,
  onCloseSidebar,
}) {
  return (
    <>
      <div
        className={`sidebar-overlay${sidebarOpen ? " sidebar-overlay--visible" : ""}`}
        onClick={onCloseSidebar}
      />
      <aside className={`sidebar${sidebarOpen ? " sidebar--open" : ""}`}>
        <div className="sidebar__header">
          <div className="sidebar__brand">
            <div className="sidebar__logo">🎯</div>
            <div>
              <div className="sidebar__title">StudyPath AI</div>
              <div className="sidebar__subtitle">Smart Learning Paths</div>
            </div>
          </div>
        </div>

        <nav className="sidebar__sections">
          <p className="sidebar__section-title">Navigation</p>
          <button
            className="sidebar__item sidebar__item--active"
            onClick={onNewChat}
          >
            <span className="sidebar__item-icon">💬</span>
            New Learning Path
          </button>

          <p className="sidebar__section-title" style={{ marginTop: "16px" }}>
            Quick Roles
          </p>
          {SIDEBAR_ROLES.map((item) => (
            <button
              key={item.role}
              className="sidebar__item"
              onClick={() => onRoleClick(item.role)}
            >
              <span className="sidebar__item-icon">{item.icon}</span>
              {item.role === "Machine Learning Engineer"
                ? "ML Engineer"
                : item.role}
            </button>
          ))}
        </nav>

        <div className="sidebar__footer">
          <button
            className="btn btn--danger btn--full"
            style={{ fontSize: "0.82rem", padding: "10px" }}
            onClick={onResetKey}
          >
            🔑 Reset API Key
          </button>
        </div>
      </aside>
    </>
  );
}
